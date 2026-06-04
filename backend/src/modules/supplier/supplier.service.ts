import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TenantRlsService } from '../tenant/tenant-rls.service';
import { ClsService } from 'nestjs-cls';
import { SupplierEntity } from './supplier.entity';

@Injectable()
export class SupplierService {
  constructor(
    private readonly rlsService: TenantRlsService,
    private readonly cls: ClsService,
    @InjectRepository(SupplierEntity)
    private supplierRepository: Repository<SupplierEntity>,
  ) {}

  // ==========================================
  // FITUR 1: DAFTAR SUPPLIER BARU
  // ==========================================
  async createSupplier(name: string, contactPerson: string, phoneNumber: string) {
    const newSupplier = this.supplierRepository.create({
      name,
      contact_person: contactPerson,
      phone_number: phoneNumber,
    });
    await this.supplierRepository.save(newSupplier);
    return {
      message: 'Berhasil mendaftarkan Pemasok Baru!',
      data: newSupplier,
    };
  }

  // ==========================================
  // FITUR 2: WEBHOOK PO KE N8N
  // ==========================================
  async generateAndSendPO(supplierPhone: string, deliveryAddress: string, overrideTenantId?: string) {
    return this.rlsService.execute(async (manager) => {
      // Gunakan overrideTenantId dari controller jika ada (untuk keperluan testing cURL)
      const tenantId = overrideTenantId || this.cls.get('tenantId');

      // Ambil barang yang stoknya kritis di bawah min_stock_alert sesuai tenant_id
      const lowStockItems = await manager.query(
        `SELECT name, stock_qty, min_stock_alert, unit
         FROM inventory
         WHERE stock_qty <= min_stock_alert AND tenant_id = $1`,
        [tenantId]
      );

      if (!lowStockItems || lowStockItems.length === 0) {
        throw new BadRequestException('Tidak ada barang yang perlu dipesan (stok masih aman atau tenant_id tidak cocok).');
      }

      // Ambil nama cabang
      const branchInfo = await manager.query(
        `SELECT name FROM tenants WHERE id = $1`,
        [tenantId]
      );
      const branchName = branchInfo?.[0]?.name ?? 'Cabang Unknown';

      // Merakit dokumen Purchase Order
      const payload = {
        po_number: `PO-${Date.now()}`,
        branch_name: branchName,
        supplier_wa_number: supplierPhone,
        delivery_address: deliveryAddress,
        items: lowStockItems,
      };

      console.log('🚀 MENGIRIM PO KE WEBHOOK:', JSON.stringify(payload, null, 2));

      return {
        message: 'Purchase Order berhasil disiapkan dan dikirim ke webhook n8n (Simulasi)!',
        po_number: payload.po_number,
        items_ordered: lowStockItems.length,
      };
    });
  }
}