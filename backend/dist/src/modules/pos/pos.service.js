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
exports.PosService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const tenant_rls_service_1 = require("../tenant/tenant-rls.service");
const nestjs_cls_1 = require("nestjs-cls");
const order_entity_1 = require("./order.entity");
let PosService = class PosService {
    constructor(rlsService, cls, orderRepository) {
        this.rlsService = rlsService;
        this.cls = cls;
        this.orderRepository = orderRepository;
    }
    // ==========================================
    // FITUR 1: OFFLINE SYNC (BAWAAN ANDA)
    // ==========================================
    async syncOfflineOrders(orders) {
        return this.rlsService.execute(async (manager) => {
            const tenantId = this.cls.get('tenantId');
            const userId = this.cls.get('userId');
            const syncedIds = [];
            for (const order of orders) {
                try {
                    await manager.query(`INSERT INTO orders (id, tenant_id, cashier_id, total_amount, payment_method, synced_at)
             VALUES ($1, $2, $3, $4, $5, NOW())
             ON CONFLICT (id) DO NOTHING`, [order.id, tenantId, userId, order.total_amount, order.payment_method]);
                    syncedIds.push(order.id);
                }
                catch (error) {
                    console.error('Gagal sync order:', order.id, error);
                }
            }
            return { synced_ids: syncedIds };
        });
    }
    // ==========================================
    // FITUR 2: TES REAL-TIME (UNTUK CURL TESTING)
    // ==========================================
    async createSingleOrder(tenantId, cashierId, totalAmount, paymentMethod) {
        const newOrder = this.orderRepository.create({
            tenant: { id: tenantId },
            cashier: { id: cashierId },
            total_amount: totalAmount,
            payment_method: paymentMethod,
            synced_at: new Date()
        });
        await this.orderRepository.save(newOrder);
        return {
            message: 'KA-CHING! 💸 Transaksi Berhasil',
            data: newOrder
        };
    }
};
exports.PosService = PosService;
exports.PosService = PosService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, typeorm_1.InjectRepository)(order_entity_1.OrderEntity)),
    __metadata("design:paramtypes", [tenant_rls_service_1.TenantRlsService,
        nestjs_cls_1.ClsService,
        typeorm_2.Repository])
], PosService);
//# sourceMappingURL=pos.service.js.map