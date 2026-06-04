import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeeEntity } from './employee.entity';
import { AttendanceEntity } from './attendance.entity'; // <-- Impor ini
import { HrisController } from './hris.controller';
import { HrisService } from './hris.service';
import { TenantRlsService } from '../tenant/tenant-rls.service';

@Module({
  // Daftarkan keduanya di sini!
  imports: [TypeOrmModule.forFeature([EmployeeEntity, AttendanceEntity])], 
  controllers: [HrisController],
  providers: [HrisService, TenantRlsService],
  exports: [HrisService],
})
export class HrisModule {}