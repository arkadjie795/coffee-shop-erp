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
exports.TenantService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const tenant_rls_service_1 = require("./tenant-rls.service");
const nestjs_cls_1 = require("nestjs-cls");
const tenant_entity_1 = require("./tenant.entity");
let TenantService = class TenantService {
    constructor(tenantRepository, // <-- Suntikan mesin TypeORM
    rlsService, cls) {
        this.tenantRepository = tenantRepository;
        this.rlsService = rlsService;
        this.cls = cls;
    }
    // === FUNGSI BAWAAN ANDA YANG SUPER CANGGIH (JANGAN DIUBAH) ===
    async getCurrentTenant() {
        return this.rlsService.execute(async (manager) => {
            const tenantId = this.cls.get('tenantId');
            const result = await manager.query(`SELECT id, name, created_at FROM tenants WHERE id = $1`, [tenantId]);
            if (!result || result.length === 0) {
                throw new common_1.NotFoundException('Cabang/Tenant tidak ditemukan');
            }
            return result[0];
        });
    }
    // === TAMBAHAN FUNGSI UNTUK BIKIN CABANG BARU ===
    async createTenant(name, domain) {
        const existingTenant = await this.tenantRepository.findOne({ where: { domain } });
        if (existingTenant) {
            throw new common_1.ConflictException(`Cabang dengan domain ${domain} sudah ada, coy!`);
        }
        const newTenant = this.tenantRepository.create({ name, domain });
        await this.tenantRepository.save(newTenant);
        return {
            message: 'Berhasil mendaftarkan cabang baru!',
            data: newTenant,
        };
    }
};
exports.TenantService = TenantService;
exports.TenantService = TenantService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(tenant_entity_1.TenantEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        tenant_rls_service_1.TenantRlsService,
        nestjs_cls_1.ClsService])
], TenantService);
//# sourceMappingURL=tenant.service.js.map