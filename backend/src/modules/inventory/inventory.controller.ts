import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { JwtAuthGuard } from '../../core/guards/jwt-auth.guard';
// RolesGuard dan Roles dihapus dulu sementara

@UseGuards(JwtAuthGuard) // <--- SATPAM KTP SAJA YANG JAGA SEKARANG
@Controller('inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get()
  // @Roles dihapus
  async getAllInventory() {
    return this.inventoryService.getInventory();
  }

  @Post('adjust')
  // @Roles dihapus
  async adjustStock(
    @Body() body: { sku: string; amount: number; action: 'add' | 'reduce' },
  ) {
    return this.inventoryService.adjustStock(body.sku, body.amount, body.action);
  }
}