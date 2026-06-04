import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { HrisService } from './hris.service';
import { JwtAuthGuard } from '../../core/guards/jwt-auth.guard';
import { RolesGuard, Roles } from '../../core/guards/roles.guard';

@Controller('hris') // Saya ubah rute dasarnya jadi 'hris'
export class HrisController {
  constructor(private readonly hrisService: HrisService) {}

  // ==========================================
  // FITUR 1: REKRUT KARYAWAN (Terbuka untuk Testing)
  // ==========================================
  @Post('employee/create')
  async createEmployee(
    @Body() body: { name: string; position: string; pin_code: string; tenant_id: string }
  ) {
    return this.hrisService.createEmployee(body.name, body.position, body.pin_code, body.tenant_id);
  }

  // ==========================================
  // FITUR 2: ABSENSI (Terlindungi ketat)
  // ==========================================
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Get('attendance/qr')
  @Roles('OWNER', 'MANAGER')
  async getQrToken() {
    return this.hrisService.getDynamicQR();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Post('attendance/scan')
  @Roles('BARISTA')
  async scanQr(
    @Body() body: { token: string; lat: number; lng: number; isMocked: boolean; }
  ) {
    return this.hrisService.submitAttendance(body.token, body.lat, body.lng, body.isMocked);
  }
}