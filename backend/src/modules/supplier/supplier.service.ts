import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';

import { TenantRlsService } from '../tenant/tenant-rls.service';
import { ClsService } from 'nestjs-cls';

@Injectable()
export class SupplierService {
  constructor(
    private readonly rlsService: TenantRlsService,
    private readonly cls: ClsService,
  ) {}

  async generateAndSendPO(
    supplierPhone: string,
    deliveryAddress: string,
  ) {
    return this.rlsService.execute(
      async (manager) => {
        const tenantId =
          this.cls.get('tenantId');

        const lowStockItems =
          await manager.query(`
            SELECT
              name,
              stock_qty,
              min_stock_alert,
              unit
            FROM inventory
            WHERE stock_qty <= min_stock_alert
          `);

        if (
          !lowStockItems ||
          lowStockItems.length === 0
        ) {
          throw new BadRequestException(
            'Tidak ada barang yang perlu dipesan (stok masih aman).',
          );
        }

        const branchInfo =
          await manager.query(
            `
            SELECT name
            FROM tenants
            WHERE id = $1
            `,
            [tenantId],
          );

        const branchName =
          branchInfo?.[0]?.name ??
          'Cabang Unknown';

        const payload = {
          po_number: `PO-${Date.now()}`,
          branch_name: branchName,
          supplier_wa_number:
            supplierPhone,
          delivery_address:
            deliveryAddress,
          items: lowStockItems,
        };

        const webhookUrl =
          process.env.WEBHOOK_URL ??
          'http://localhost/webhook/supplier-po';

        try {
          const response =
            await fetch(
              webhookUrl,
              {
                method: 'POST',
                headers: {
                  'Content-Type':
                    'application/json',
                },
                body: JSON.stringify(
                  payload,
                ),
              },
            );

          if (!response.ok) {
            throw new Error(
              `HTTP error status: ${response.status}`,
            );
          }

          return {
            message:
              'Purchase Order berhasil dikirim ke webhook n8n',
            po_number:
              payload.po_number,
            items_ordered:
              lowStockItems.length,
          };
        } catch (error) {
          console.error(
            'Gagal mengirim Webhook ke n8n:',
            error,
          );

          throw new BadRequestException(
            'Gagal mengirim pesan ke sistem Automasi n8n.',
          );
        }
      },
    );
  }
}