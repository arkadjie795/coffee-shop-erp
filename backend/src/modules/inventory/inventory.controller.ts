import {
  Controller,
  Get,
  UseGuards,
} from '@nestjs/common';

import { InventoryService } from './inventory.service';

import { JwtAuthGuard } from '../../core/guards/jwt-auth.guard';
import {
  RolesGuard,
  Roles,
} from '../../core/guards/roles.guard';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('inventory')
export class InventoryController {
  constructor(
    private readonly inventoryService: InventoryService,
  ) {}

  @Get()
  @Roles('OWNER', 'MANAGER', 'BARISTA')
  async getAllInventory() {
    return this.inventoryService.getInventory();
  }
}