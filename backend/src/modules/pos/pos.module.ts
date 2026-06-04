import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // <-- Impor TypeORM
import { OrderEntity } from './order.entity'; // <-- Impor Entity
import { PosController } from './pos.controller';
import { PosService } from './pos.service';

@Module({
  imports: [TypeOrmModule.forFeature([OrderEntity])], // <-- Daftarkan
  controllers: [PosController],
  providers: [PosService],
})
export class PosModule {}