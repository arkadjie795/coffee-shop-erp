import { Controller, Post, Body } from '@nestjs/common';
import { PayrollService } from './payroll.service';

@Controller('payroll')
export class PayrollController {
 constructor(private readonly payrollService: PayrollService) {}

 @Post('calculate')
 async generatePayroll(
  @Body() body: { employee_id: string; start_date: string; end_date: string }
 ) {
  return this.payrollService.calculatePayroll(body.employee_id, body.start_date, body.end_date);
 }
}