"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nestjs_cls_1 = require("nestjs-cls");
const database_module_1 = require("./database/database.module");
const auth_module_1 = require("./modules/auth/auth.module");
const tenant_module_1 = require("./modules/tenant/tenant.module");
const pos_module_1 = require("./modules/pos/pos.module");
const inventory_module_1 = require("./modules/inventory/inventory.module");
const hris_module_1 = require("./modules/hris/hris.module");
const payroll_module_1 = require("./modules/payroll/payroll.module");
const supplier_module_1 = require("./modules/supplier/supplier.module");
const tenant_middleware_1 = require("./core/middleware/tenant.middleware");
let AppModule = class AppModule {
    configure(consumer) {
        consumer
            .apply(tenant_middleware_1.TenantMiddleware)
            .forRoutes('*');
    }
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            // Tambahkan ConfigModule di baris paling atas dari imports
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: '.env',
            }),
            nestjs_cls_1.ClsModule.forRoot({
                global: true,
            }),
            database_module_1.DatabaseModule,
            auth_module_1.AuthModule,
            tenant_module_1.TenantModule,
            pos_module_1.PosModule,
            inventory_module_1.InventoryModule,
            hris_module_1.HrisModule,
            payroll_module_1.PayrollModule,
            supplier_module_1.SupplierModule,
        ],
        controllers: [],
        providers: [],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map