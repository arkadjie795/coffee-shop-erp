import { Module } from '@nestjs/common';
import { HrisController } from './hris.controller';
import { HrisService } from './hris.service';
import { TenantRlsService } from '../tenant/tenant-rls.service';

@Module({
  controllers: [HrisController],
  providers: [HrisService, TenantRlsService],
  exports: [HrisService],
})
export class HrisModule {}