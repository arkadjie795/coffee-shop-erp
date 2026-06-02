import {
  Controller,
  Post,
  Body,
  UseGuards,
} from '@nestjs/common';

import { SupplierService } from './supplier.service';

import { JwtAuthGuard } from '../../core/guards/jwt-auth.guard';

import {
  RolesGuard,
  Roles,
} from '../../core/guards/roles.guard';

@UseGuards(
  JwtAuthGuard,
  RolesGuard,
)
@Controller('supplier')
export class SupplierController {
  constructor(
    private readonly supplierService: SupplierService,
  ) {}

  @Post('order')
  @Roles(
    'OWNER',
    'MANAGER',
  )
  async triggerPurchaseOrder(
    @Body()
    body: {
      supplierPhone: string;
      deliveryAddress: string;
    },
  ) {
    return this.supplierService.generateAndSendPO(
      body.supplierPhone,
      body.deliveryAddress,
    );
  }
}