import { Injectable, BadRequestException } from '@nestjs/common';
import { TenantRlsService } from '../tenant/tenant-rls.service';
import { ClsService } from 'nestjs-cls';

@Injectable()
export class PayrollService {
 constructor(
  private rlsService: TenantRlsService,
  private cls: ClsService
 ) {}

 async calculatePayroll(userId: string, startDate: string, endDate: string) {
  return this.rlsService.execute(async (manager) => {
   const userResult = await manager.query(
    `SELECT hourly_rate FROM users WHERE id = $1`,
    [userId]
   );

   if (!userResult || userResult.length === 0) {
    throw new BadRequestException('Karyawan tidak ditemukan.');
   }

   const hourlyRate = parseFloat(userResult[0].hourly_rate);

   const attendanceResult = await manager.query(
    `SELECT check_in, check_out, is_valid 
     FROM attendance 
     WHERE user_id = $1 
     AND check_in >= $2 
     AND check_in <= $3 
     AND is_valid = true 
     AND check_out IS NOT NULL`,
    [userId, startDate, endDate]
   );

   let totalHours = 0;
   let totalOvertimeHours = 0;

   for (const record of attendanceResult) {
    const checkIn = new Date(record.check_in).getTime();
    const checkOut = new Date(record.check_out).getTime();
    const hoursWorked = (checkOut - checkIn) / (1000 * 60 * 60);

    if (hoursWorked > 8) {
     totalHours += 8;
     totalOvertimeHours += (hoursWorked - 8);
    } else {
     totalHours += hoursWorked;
    }
   }

   const basePay = totalHours * hourlyRate;
   const overtimePay = totalOvertimeHours * (hourlyRate * 1.5);
   const totalPay = basePay + overtimePay;

   return {
    user_id: userId,
    period: { start: startDate, end: endDate },
    total_hours_normal: totalHours.toFixed(2),
    total_hours_overtime: totalOvertimeHours.toFixed(2),
    base_pay: Math.round(basePay),
    overtime_pay: Math.round(overtimePay),
    total_salary: Math.round(totalPay)
   };
  });
 }
}