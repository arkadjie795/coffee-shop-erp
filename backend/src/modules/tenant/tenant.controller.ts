import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { TenantService } from './tenant.service';
import { JwtAuthGuard } from '../../core/guards/jwt-auth.guard';

@Controller('tenant')
export class TenantController {
  constructor(private readonly tenantService: TenantService) {}

  // Endpoint bawaan Anda (Dilindungi Satpam JWT)
  @UseGuards(JwtAuthGuard)
  @Get('info')
  async getTenantInfo() {
    return this.tenantService.getCurrentTenant();
  }

  // Endpoint Baru: Bikin Cabang (Terbuka untuk Setup Awal)
  @Post('create')
  async createTenant(@Body() body: { name: string; domain: string }) {
    return this.tenantService.createTenant(body.name, body.domain);
  }
}