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
exports.PayrollService = void 0;
const common_1 = require("@nestjs/common");
const tenant_rls_service_1 = require("../tenant/tenant-rls.service");
const nestjs_cls_1 = require("nestjs-cls");
let PayrollService = class PayrollService {
    constructor(rlsService, cls) {
        this.rlsService = rlsService;
        this.cls = cls;
    }
    async calculatePayroll(userId, startDate, endDate) {
        return this.rlsService.execute(async (manager) => {
            const userResult = await manager.query(`
            SELECT hourly_rate
            FROM users
            WHERE id = $1
            `, [userId]);
            if (!userResult ||
                userResult.length === 0) {
                throw new common_1.BadRequestException('Karyawan tidak ditemukan.');
            }
            const hourlyRate = parseFloat(userResult[0].hourly_rate);
            const attendanceResult = await manager.query(`
            SELECT
              check_in,
              check_out,
              is_valid
            FROM attendance
            WHERE user_id = $1
              AND check_in >= $2
              AND check_in <= $3
              AND is_valid = true
              AND check_out IS NOT NULL
            `, [userId, startDate, endDate]);
            let totalHours = 0;
            let totalOvertimeHours = 0;
            for (const record of attendanceResult) {
                const checkIn = new Date(record.check_in);
                const checkOut = new Date(record.check_out);
                const hoursWorked = (checkOut.getTime() -
                    checkIn.getTime()) /
                    (1000 * 60 * 60);
                if (hoursWorked > 8) {
                    totalHours += 8;
                    totalOvertimeHours +=
                        hoursWorked - 8;
                }
                else {
                    totalHours += hoursWorked;
                }
            }
            const basePay = totalHours * hourlyRate;
            const overtimePay = totalOvertimeHours *
                (hourlyRate * 1.5);
            const totalPay = basePay + overtimePay;
            return {
                user_id: userId,
                period: {
                    start: startDate,
                    end: endDate,
                },
                total_hours_normal: totalHours.toFixed(2),
                total_hours_overtime: totalOvertimeHours.toFixed(2),
                base_pay: Math.round(basePay),
                overtime_pay: Math.round(overtimePay),
                total_salary: Math.round(totalPay),
            };
        });
    }
};
exports.PayrollService = PayrollService;
exports.PayrollService = PayrollService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [tenant_rls_service_1.TenantRlsService,
        nestjs_cls_1.ClsService])
], PayrollService);
//# sourceMappingURL=payroll.service.js.map