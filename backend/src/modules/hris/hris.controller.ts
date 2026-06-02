import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { HrisService } from './hris.service';
import { JwtAuthGuard } from '../../core/guards/jwt-auth.guard';
import { RolesGuard, Roles } from '../../core/guards/roles.guard';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('hris/attendance')
export class HrisController {
  constructor(private readonly hrisService: HrisService) {}

  @Get('qr')
  @Roles('OWNER', 'MANAGER')
  async getQrToken() {
    return this.hrisService.getDynamicQR();
  }

  @Post('scan')
  @Roles('BARISTA')
  async scanQr(
    @Body() body: {
      token: string;
      lat: number;
      lng: number;
      isMocked: boolean;
    },
  ) {
    return this.hrisService.submitAttendance(
      body.token,
      body.lat,
      body.lng,
      body.isMocked,
    );
  }
}