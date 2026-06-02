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
exports.TenantRlsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const nestjs_cls_1 = require("nestjs-cls");
let TenantRlsService = class TenantRlsService {
    constructor(dataSource, cls) {
        this.dataSource = dataSource;
        this.cls = cls;
    }
    async execute(operation) {
        const tenantId = this.cls.get('tenantId');
        return this.dataSource.transaction(async (manager) => {
            if (tenantId) {
                await manager.query(`SET LOCAL app.current_tenant = '${tenantId}';`);
            }
            return operation(manager);
        });
    }
};
exports.TenantRlsService = TenantRlsService;
exports.TenantRlsService = TenantRlsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeorm_1.DataSource,
        nestjs_cls_1.ClsService])
], TenantRlsService);
//# sourceMappingURL=tenant-rls.service.js.map