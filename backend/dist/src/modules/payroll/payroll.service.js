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
exports.PayrollService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const tenant_rls_service_1 = require("../tenant/tenant-rls.service");
const nestjs_cls_1 = require("nestjs-cls");
const payroll_entity_1 = require("./payroll.entity");
let PayrollService = class PayrollService {
    constructor(rlsService, cls, payrollRepository) {
        this.rlsService = rlsService;
        this.cls = cls;
        this.payrollRepository = payrollRepository;
    }
    async calculatePayroll(employeeId, startDate, endDate) {
        return this.rlsService.execute(async (manager) => {
            // 1. Ambil hourly_rate dari tabel employees
            const userResult = await manager.query(`SELECT hourly_rate FROM employees WHERE id = $1`, [employeeId]);
            if (!userResult || userResult.length === 0) {
                throw new common_1.BadRequestException('Karyawan tidak ditemukan di database.');
            }
            const hourlyRate = parseFloat(userResult[0].hourly_rate);
            // 2. Kalkulasi Absensi
            const attendanceResult = await manager.query(`SELECT check_in, check_out, is_valid 
     FROM attendance 
     WHERE user_id = $1 
     AND check_in >= $2 
     AND check_in <= $3 
     AND is_valid = true 
     AND check_out IS NOT NULL`, [employeeId, startDate, endDate]);
            let totalHours = 0;
            let totalOvertimeHours = 0;
            for (const record of attendanceResult) {
                const checkIn = new Date(record.check_in).getTime();
                const checkOut = new Date(record.check_out).getTime();
                const hoursWorked = (checkOut - checkIn) / (1000 * 60 * 60);
                if (hoursWorked > 8) {
                    totalHours += 8;
                    totalOvertimeHours += (hoursWorked - 8);
                }
                else {
                    totalHours += hoursWorked;
                }
            }
            const basePay = totalHours * hourlyRate;
            const overtimePay = totalOvertimeHours * (hourlyRate * 1.5);
            const totalPay = basePay + overtimePay;
            // 3. Simpan ke database Docker
            const newPayroll = this.payrollRepository.create({
                employee: { id: employeeId },
                period_start: startDate,
                period_end: endDate,
                total_hours_normal: parseFloat(totalHours.toFixed(2)),
                total_hours_overtime: parseFloat(totalOvertimeHours.toFixed(2)),
                base_pay: Math.round(basePay),
                overtime_pay: Math.round(overtimePay),
                total_salary: Math.round(totalPay)
            });
            await this.payrollRepository.save(newPayroll);
            return {
                message: "Slip Gaji Berhasil Dicetak & Disimpan!",
                data: newPayroll
            };
        });
    }
};
exports.PayrollService = PayrollService;
exports.PayrollService = PayrollService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, typeorm_1.InjectRepository)(payroll_entity_1.PayrollEntity)),
    __metadata("design:paramtypes", [tenant_rls_service_1.TenantRlsService,
        nestjs_cls_1.ClsService,
        typeorm_2.Repository])
], PayrollService);
//# sourceMappingURL=payroll.service.js.map