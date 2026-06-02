import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { PayrollService } from './payroll.service';
import { JwtAuthGuard } from '../../core/guards/jwt-auth.guard';
import { RolesGuard, Roles } from '../../core/guards/roles.guard';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('payroll')
export class PayrollController {
 constructor(private readonly payrollService: PayrollService) {}

 @Get('calculate')
 @Roles('OWNER', 'MANAGER')
 async getPayroll(
  @Query('userId') userId: string,
  @Query('startDate') startDate: string,
  @Query('endDate') endDate: string
 ) {
  return this.payrollService.calculatePayroll(userId, startDate, endDate);
 }
}