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
exports.HrisController = void 0;
const common_1 = require("@nestjs/common");
const hris_service_1 = require("./hris.service");
const jwt_auth_guard_1 = require("../../core/guards/jwt-auth.guard");
const roles_guard_1 = require("../../core/guards/roles.guard");
let HrisController = class HrisController {
    constructor(hrisService) {
        this.hrisService = hrisService;
    }
    // ==========================================
    // FITUR 1: REKRUT KARYAWAN (Terbuka untuk Testing)
    // ==========================================
    async createEmployee(body) {
        return this.hrisService.createEmployee(body.name, body.position, body.pin_code, body.tenant_id);
    }
    // ==========================================
    // FITUR 2: ABSENSI (Terlindungi ketat)
    // ==========================================
    async getQrToken() {
        return this.hrisService.getDynamicQR();
    }
    async scanQr(body) {
        return this.hrisService.submitAttendance(body.token, body.lat, body.lng, body.isMocked);
    }
};
exports.HrisController = HrisController;
__decorate([
    (0, common_1.Post)('employee/create'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], HrisController.prototype, "createEmployee", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, common_1.Get)('attendance/qr'),
    (0, roles_guard_1.Roles)('OWNER', 'MANAGER'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], HrisController.prototype, "getQrToken", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, common_1.Post)('attendance/scan'),
    (0, roles_guard_1.Roles)('BARISTA'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], HrisController.prototype, "scanQr", null);
exports.HrisController = HrisController = __decorate([
    (0, common_1.Controller)('hris') // Saya ubah rute dasarnya jadi 'hris'
    ,
    __metadata("design:paramtypes", [hris_service_1.HrisService])
], HrisController);
//# sourceMappingURL=hris.controller.js.map