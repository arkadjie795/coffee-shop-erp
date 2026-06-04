import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // <-- Impor TypeORM
import { PayrollEntity } from './payroll.entity'; // <-- Impor Entity
import { PayrollController } from './payroll.controller';
import { PayrollService } from './payroll.service';

@Module({
 imports: [TypeOrmModule.forFeature([PayrollEntity])], // <-- Daftarkan
 controllers: [PayrollController],
 providers: [PayrollService],
 exports: [PayrollService]
})
export class PayrollModule {}