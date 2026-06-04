import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // Tambahkan ini
import { InventoryEntity } from './inventory.entity'; // Tambahkan ini
import { InventoryController } from './inventory.controller';
import { InventoryService } from './inventory.service';

@Module({
  // Daftarkan Entity ke dalam imports
  imports: [TypeOrmModule.forFeature([InventoryEntity])],
  controllers: [InventoryController],
  providers: [InventoryService],
  exports: [InventoryService],
})
export class InventoryModule {}