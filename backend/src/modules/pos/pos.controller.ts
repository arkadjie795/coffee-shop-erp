import {
  Controller,
  Post,
  Body,
  UseGuards,
} from '@nestjs/common';

import { PosService } from './pos.service';

import { JwtAuthGuard } from '../../core/guards/jwt-auth.guard';

import {
  RolesGuard,
  Roles,
} from '../../core/guards/roles.guard';

@UseGuards(
  JwtAuthGuard,
  RolesGuard,
)
@Controller('pos')
export class PosController {
  constructor(
    private readonly posService: PosService,
  ) {}

  @Post('sync/orders')
  @Roles(
    'OWNER',
    'MANAGER',
    'BARISTA',
  )
  async syncOrders(
    @Body()
    body: {
      orders: any[];
    },
  ) {
    return this.posService.syncOfflineOrders(
      body.orders,
    );
  }
}