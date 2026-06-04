"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HrisModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const employee_entity_1 = require("./employee.entity");
const attendance_entity_1 = require("./attendance.entity"); // <-- Impor ini
const hris_controller_1 = require("./hris.controller");
const hris_service_1 = require("./hris.service");
const tenant_rls_service_1 = require("../tenant/tenant-rls.service");
let HrisModule = class HrisModule {
};
exports.HrisModule = HrisModule;
exports.HrisModule = HrisModule = __decorate([
    (0, common_1.Module)({
        // Daftarkan keduanya di sini!
        imports: [typeorm_1.TypeOrmModule.forFeature([employee_entity_1.EmployeeEntity, attendance_entity_1.AttendanceEntity])],
        controllers: [hris_controller_1.HrisController],
        providers: [hris_service_1.HrisService, tenant_rls_service_1.TenantRlsService],
        exports: [hris_service_1.HrisService],
    })
], HrisModule);
//# sourceMappingURL=hris.module.js.map