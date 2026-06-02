import { Injectable } from '@nestjs/common';

import { TenantRlsService } from '../tenant/tenant-rls.service';
import { ClsService } from 'nestjs-cls';

@Injectable()
export class PosService {
  constructor(
    private readonly rlsService: TenantRlsService,
    private readonly cls: ClsService,
  ) {}

  async syncOfflineOrders(orders: any[]) {
    return this.rlsService.execute(
      async (manager) => {
        const tenantId =
          this.cls.get('tenantId');

        const userId =
          this.cls.get('userId');

        const syncedIds: string[] = [];

        for (const order of orders) {
          try {
            await manager.query(
              `
              INSERT INTO orders (
                id,
                tenant_id,
                cashier_id,
                total_amount,
                payment_method,
                synced_at
              )
              VALUES (
                $1,
                $2,
                $3,
                $4,
                $5,
                NOW()
              )
              ON CONFLICT (id)
              DO NOTHING
              `,
              [
                order.id,
                tenantId,
                userId,
                order.total_amount,
                order.payment_method,
              ],
            );

            syncedIds.push(order.id);
          } catch (error) {
            console.error(
              'Gagal sync order:',
              order.id,
              error,
            );
          }
        }

        return {
          synced_ids: syncedIds,
        };
      },
    );
  }
}