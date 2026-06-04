import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TenantRlsService } from '../tenant/tenant-rls.service';
import { ClsService } from 'nestjs-cls';
import { PayrollEntity } from './payroll.entity';

@Injectable()
export class PayrollService {
 constructor(
  private rlsService: TenantRlsService,
  private cls: ClsService,
  @InjectRepository(PayrollEntity)
  private payrollRepository: Repository<PayrollEntity>,
 ) {}

 async calculatePayroll(employeeId: string, startDate: string, endDate: string) {
  return this.rlsService.execute(async (manager) => {
   // 1. Ambil hourly_rate dari tabel employees
   const userResult = await manager.query(
    `SELECT hourly_rate FROM employees WHERE id = $1`,
    [employeeId]
   );

   if (!userResult || userResult.length === 0) {
    throw new BadRequestException('Karyawan tidak ditemukan di database.');
   }

   const hourlyRate = parseFloat(userResult[0].hourly_rate);

   // 2. Kalkulasi Absensi
   const attendanceResult = await manager.query(
    `SELECT check_in, check_out, is_valid 
     FROM attendance 
     WHERE user_id = $1 
     AND check_in >= $2 
     AND check_in <= $3 
     AND is_valid = true 
     AND check_out IS NOT NULL`,
    [employeeId, startDate, endDate]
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
}