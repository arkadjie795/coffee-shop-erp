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
exports.HrisService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const tenant_rls_service_1 = require("../tenant/tenant-rls.service");
const nestjs_cls_1 = require("nestjs-cls");
const crypto = require("crypto");
const employee_entity_1 = require("./employee.entity"); // Tambahan kita
let HrisService = class HrisService {
    constructor(cls, rlsService, employeeRepository) {
        this.cls = cls;
        this.rlsService = rlsService;
        this.employeeRepository = employeeRepository;
    }
    // ==========================================
    // FITUR 1: REKRUT KARYAWAN (TAMBAHAN KITA)
    // ==========================================
    async createEmployee(name, position, pin_code, tenant_id) {
        const existingPin = await this.employeeRepository.findOne({ where: { pin_code } });
        if (existingPin) {
            throw new common_1.ConflictException(`Gagal! PIN ${pin_code} sudah dipakai karyawan lain.`);
        }
        const newEmployee = this.employeeRepository.create({
            name,
            position,
            pin_code,
            tenant: { id: tenant_id },
        });
        await this.employeeRepository.save(newEmployee);
        return {
            message: `Berhasil merekrut ${position} baru untuk cabang tersebut!`,
            data: newEmployee,
        };
    }
    // ==========================================
    // FITUR 2: ABSENSI CANGGIH (BAWAAN ANDA)
    // ==========================================
    generateTOTP(secret) {
        const timeStep = Math.floor(Date.now() / 30000);
        const data = Buffer.from(timeStep.toString());
        const hash = crypto.createHmac('sha256', secret).update(data).digest('hex');
        return (parseInt(hash.substring(0, 8), 16) % 1000000).toString().padStart(6, '0');
    }
    calculateDistance(lat1, lon1, lat2, lon2) {
        const R = 6371e3;
        const dLat = ((lat2 - lat1) * Math.PI) / 180;
        const dLon = ((lon2 - lon1) * Math.PI) / 180;
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos((lat1 * Math.PI) / 180) *
                Math.cos((lat2 * Math.PI) / 180) *
                Math.sin(dLon / 2) *
                Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }
    async getDynamicQR() {
        const tenantId = this.cls.get('tenantId');
        const token = this.generateTOTP(tenantId);
        return {
            qr_token: token,
            expires_in: 30 - (Math.floor(Date.now() / 1000) % 30),
        };
    }
    async submitAttendance(token, lat, lng, isMocked) {
        const tenantId = this.cls.get('tenantId');
        const userId = this.cls.get('userId');
        if (isMocked) {
            throw new common_1.BadRequestException('Aplikasi Fake GPS Terdeteksi! Absensi Ditolak.');
        }
        const expectedToken = this.generateTOTP(tenantId);
        if (token !== expectedToken) {
            throw new common_1.BadRequestException('QR Code tidak valid atau sudah kedaluwarsa.');
        }
        const storeLat = -6.2088; // Koordinat Toko
        const storeLng = 106.8456;
        const distance = this.calculateDistance(storeLat, storeLng, lat, lng);
        if (distance > 50) {
            throw new common_1.BadRequestException(`Anda berada di luar radius toko (${Math.round(distance)} meter).`);
        }
        return this.rlsService.execute(async (manager) => {
            const result = await manager.query(`INSERT INTO attendance (tenant_id, user_id, check_in, is_mocked_gps, is_valid)
         VALUES ($1, $2, NOW(), $3, true)
         RETURNING id, check_in`, [tenantId, userId, isMocked]);
            return { message: 'Absensi berhasil', data: result };
        });
    }
};
exports.HrisService = HrisService;
exports.HrisService = HrisService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, typeorm_1.InjectRepository)(employee_entity_1.EmployeeEntity)),
    __metadata("design:paramtypes", [nestjs_cls_1.ClsService,
        tenant_rls_service_1.TenantRlsService,
        typeorm_2.Repository])
], HrisService);
//# sourceMappingURL=hris.service.js.map