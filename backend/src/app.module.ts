import {
  Module,
  MiddlewareConsumer,
  NestModule,
} from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ClsModule } from 'nestjs-cls';

import { DatabaseModule } from './database/database.module';
import { AuthModule } from './modules/auth/auth.module';
import { TenantModule } from './modules/tenant/tenant.module';
import { PosModule } from './modules/pos/pos.module';
import { InventoryModule } from './modules/inventory/inventory.module';
import { HrisModule } from './modules/hris/hris.module';
import { PayrollModule } from './modules/payroll/payroll.module';
import { SupplierModule } from './modules/supplier/supplier.module';

import { TenantMiddleware } from './core/middleware/tenant.middleware';

@Module({
  imports: [
    // Tambahkan ConfigModule di baris paling atas dari imports
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    ClsModule.forRoot({
      global: true,
    }),

    DatabaseModule,

    AuthModule,
    TenantModule,
    PosModule,
    InventoryModule,
    HrisModule,
    PayrollModule,
    SupplierModule,
  ],

  controllers: [],
  providers: [],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(TenantMiddleware)
      .forRoutes('*');
  }
}