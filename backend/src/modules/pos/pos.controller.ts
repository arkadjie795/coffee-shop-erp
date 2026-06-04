import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { PosService } from './pos.service';
import { JwtAuthGuard } from '../../core/guards/jwt-auth.guard';
import { RolesGuard, Roles } from '../../core/guards/roles.guard';

@Controller('pos')
export class PosController {
  constructor(private readonly posService: PosService) {}

  // ==========================================
  // FITUR 1: OFFLINE SYNC (Terlindungi)
  // ==========================================
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Post('sync/orders')
  @Roles('OWNER', 'MANAGER', 'BARISTA')
  async syncOrders(@Body() body: { orders: any[] }) {
    return this.posService.syncOfflineOrders(body.orders);
  }

  // ==========================================
  // FITUR 2: TEST REAL-TIME (Bypass sementara buat test DBeaver)
  // ==========================================
  @Post('order')
  async testCreateOrder(
    @Body() body: { tenant_id: string; cashier_id: string; total_amount: number; payment_method: string }
  ) {
    return this.posService.createSingleOrder(body.tenant_id, body.cashier_id, body.total_amount, body.payment_method);
  }
}