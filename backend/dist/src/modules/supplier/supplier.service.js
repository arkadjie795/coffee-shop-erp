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
Object.defineProperty(exports, "__esModule", { value: true });
exports.SupplierService = void 0;
const common_1 = require("@nestjs/common");
const tenant_rls_service_1 = require("../tenant/tenant-rls.service");
const nestjs_cls_1 = require("nestjs-cls");
let SupplierService = class SupplierService {
    constructor(rlsService, cls) {
        this.rlsService = rlsService;
        this.cls = cls;
    }
    async generateAndSendPO(supplierPhone, deliveryAddress) {
        return this.rlsService.execute(async (manager) => {
            const tenantId = this.cls.get('tenantId');
            const lowStockItems = await manager.query(`
            SELECT
              name,
              stock_qty,
              min_stock_alert,
              unit
            FROM inventory
            WHERE stock_qty <= min_stock_alert
          `);
            if (!lowStockItems ||
                lowStockItems.length === 0) {
                throw new common_1.BadRequestException('Tidak ada barang yang perlu dipesan (stok masih aman).');
            }
            const branchInfo = await manager.query(`
            SELECT name
            FROM tenants
            WHERE id = $1
            `, [tenantId]);
            const branchName = branchInfo?.[0]?.name ??
                'Cabang Unknown';
            const payload = {
                po_number: `PO-${Date.now()}`,
                branch_name: branchName,
                supplier_wa_number: supplierPhone,
                delivery_address: deliveryAddress,
                items: lowStockItems,
            };
            const webhookUrl = process.env.WEBHOOK_URL ??
                'http://localhost/webhook/supplier-po';
            try {
                const response = await fetch(webhookUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(payload),
                });
                if (!response.ok) {
                    throw new Error(`HTTP error status: ${response.status}`);
                }
                return {
                    message: 'Purchase Order berhasil dikirim ke webhook n8n',
                    po_number: payload.po_number,
                    items_ordered: lowStockItems.length,
                };
            }
            catch (error) {
                console.error('Gagal mengirim Webhook ke n8n:', error);
                throw new common_1.BadRequestException('Gagal mengirim pesan ke sistem Automasi n8n.');
            }
        });
    }
};
exports.SupplierService = SupplierService;
exports.SupplierService = SupplierService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [tenant_rls_service_1.TenantRlsService,
        nestjs_cls_1.ClsService])
], SupplierService);
//# sourceMappingURL=supplier.service.js.map