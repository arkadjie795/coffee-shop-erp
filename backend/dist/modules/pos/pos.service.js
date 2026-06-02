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
exports.PosService = void 0;
const common_1 = require("@nestjs/common");
const tenant_rls_service_1 = require("../tenant/tenant-rls.service");
const nestjs_cls_1 = require("nestjs-cls");
let PosService = class PosService {
    constructor(rlsService, cls) {
        this.rlsService = rlsService;
        this.cls = cls;
    }
    async syncOfflineOrders(orders) {
        return this.rlsService.execute(async (manager) => {
            const tenantId = this.cls.get('tenantId');
            const userId = this.cls.get('userId');
            const syncedIds = [];
            for (const order of orders) {
                try {
                    await manager.query(`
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
              `, [
                        order.id,
                        tenantId,
                        userId,
                        order.total_amount,
                        order.payment_method,
                    ]);
                    syncedIds.push(order.id);
                }
                catch (error) {
                    console.error('Gagal sync order:', order.id, error);
                }
            }
            return {
                synced_ids: syncedIds,
            };
        });
    }
};
exports.PosService = PosService;
exports.PosService = PosService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [tenant_rls_service_1.TenantRlsService,
        nestjs_cls_1.ClsService])
], PosService);
//# sourceMappingURL=pos.service.js.map