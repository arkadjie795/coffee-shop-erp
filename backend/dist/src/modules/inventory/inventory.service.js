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
exports.InventoryService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const inventory_entity_1 = require("./inventory.entity");
const tenant_rls_service_1 = require("../tenant/tenant-rls.service");
const nestjs_cls_1 = require("nestjs-cls");
let InventoryService = class InventoryService {
    constructor(inventoryRepository, // Tambahkan injector TypeORM
    rlsService, cls) {
        this.inventoryRepository = inventoryRepository;
        this.rlsService = rlsService;
        this.cls = cls;
    }
    // ... (BIARKAN FUNGSI getInventory() BAWAAN ANDA DI SINI) ...
    async getInventory() {
        return this.rlsService.execute(async (manager) => {
            return manager.query(`
        SELECT id, name, stock_qty, min_stock_alert, unit
        FROM inventory ORDER BY name ASC
      `);
        });
    }
    // ... (BIARKAN FUNGSI deductInventoryViaBOM() BAWAAN ANDA DI SINI) ...
    // === TAMBAHKAN FUNGSI BARU INI DI BAWAHNYA ===
    async adjustStock(sku, amount, action) {
        let item = await this.inventoryRepository.findOne({ where: { sku } });
        // Fitur Otomatis: Buat barang kalau belum terdaftar
        if (!item) {
            item = this.inventoryRepository.create({
                sku: sku.toUpperCase(),
                name: `Kopi / Bahan ${sku}`,
                stock_qty: 0,
                min_stock_alert: 5,
                unit: 'kg'
            });
            await this.inventoryRepository.save(item);
        }
        if (action === 'add') {
            item.stock_qty += amount;
        }
        else if (action === 'reduce') {
            if (item.stock_qty < amount) {
                throw new common_1.BadRequestException(`Stok gagal dikurangi! Sisa stok: ${item.stock_qty}`);
            }
            item.stock_qty -= amount;
        }
        await this.inventoryRepository.save(item);
        return {
            message: `Berhasil ${action} stok untuk ${item.name}`,
            data: item,
        };
    }
};
exports.InventoryService = InventoryService;
exports.InventoryService = InventoryService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(inventory_entity_1.InventoryEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        tenant_rls_service_1.TenantRlsService,
        nestjs_cls_1.ClsService])
], InventoryService);
//# sourceMappingURL=inventory.service.js.map