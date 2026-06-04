"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SupplierService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const tenant_rls_service_1 = require("../tenant/tenant-rls.service");
const nestjs_cls_1 = require("nestjs-cls");
const supplier_entity_1 = require("./supplier.entity");
let SupplierService = class SupplierService {
    constructor(rlsService, cls, supplierRepository) {
        this.rlsService = rlsService;
        this.cls = cls;
        this.supplierRepository = supplierRepository;
    }
    // ==========================================
    // FITUR 1: DAFTAR SUPPLIER BARU
    // ==========================================
    async createSupplier(name, contactPerson, phoneNumber) {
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
    async generateAndSendPO(supplierPhone, deliveryAddress, overrideTenantId) {
        return this.rlsService.execute(async (manager) => {
            // Gunakan overrideTenantId dari controller jika ada (untuk keperluan testing cURL)
            const tenantId = overrideTenantId || this.cls.get('tenantId');
            // Ambil barang yang stoknya kritis di bawah min_stock_alert sesuai tenant_id
            const lowStockItems = await manager.query(`SELECT name, stock_qty, min_stock_alert, unit
         FROM inventory
         WHERE stock_qty <= min_stock_alert AND tenant_id = $1`, [tenantId]);
            if (!lowStockItems || lowStockItems.length === 0) {
                throw new common_1.BadRequestException('Tidak ada barang yang perlu dipesan (stok masih aman atau tenant_id tidak cocok).');
            }
            // Ambil nama cabang
            const branchInfo = await manager.query(`SELECT name FROM tenants WHERE id = $1`, [tenantId]);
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
};
exports.SupplierService = SupplierService;
exports.SupplierService = SupplierService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, typeorm_1.InjectRepository)(supplier_entity_1.SupplierEntity)),
    __metadata("design:paramtypes", [tenant_rls_service_1.TenantRlsService,
        nestjs_cls_1.ClsService,
        typeorm_2.Repository])
], SupplierService);
//# sourceMappingURL=supplier.service.js.map