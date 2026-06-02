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
exports.TenantService = void 0;
const common_1 = require("@nestjs/common");
const tenant_rls_service_1 = require("./tenant-rls.service");
const nestjs_cls_1 = require("nestjs-cls");
let TenantService = class TenantService {
    constructor(rlsService, cls) {
        this.rlsService = rlsService;
        this.cls = cls;
    }
    async getCurrentTenant() {
        return this.rlsService.execute(async (manager) => {
            const tenantId = this.cls.get('tenantId');
            const result = await manager.query(`
            SELECT
              id,
              name,
              created_at
            FROM tenants
            WHERE id = $1
            `, [tenantId]);
            if (!result ||
                result.length === 0) {
                throw new common_1.NotFoundException('Cabang/Tenant tidak ditemukan');
            }
            return result[0];
        });
    }
};
exports.TenantService = TenantService;
exports.TenantService = TenantService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [tenant_rls_service_1.TenantRlsService,
        nestjs_cls_1.ClsService])
], TenantService);
//# sourceMappingURL=tenant.service.js.map