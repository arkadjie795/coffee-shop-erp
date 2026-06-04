import { Controller, Post, Body } from '@nestjs/common';
import { SupplierService } from './supplier.service';

@Controller('supplier')
export class SupplierController {
  constructor(private readonly supplierService: SupplierService) {}

  // ==========================================
  // FITUR 1: DAFTAR SUPPLIER BARU
  // ==========================================
  @Post('create')
  async createSupplier(
    @Body() body: { name: string; contact_person: string; phone_number: string }
  ) {
    return this.supplierService.createSupplier(body.name, body.contact_person, body.phone_number);
  }

  // ==========================================
  // FITUR 2: KIRIM PO (SUPPORT OVERRIDE FOR TESTING)
  // ==========================================
  @Post('purchase-order')
  async triggerPO(
    @Body() body: { supplier_phone: string; delivery_address: string; tenant_id: string }
  ) {
    // Lempar tenant_id dari body langsung sebagai parameter ketiga
    return this.supplierService.generateAndSendPO(body.supplier_phone, body.delivery_address, body.tenant_id);
  }
}