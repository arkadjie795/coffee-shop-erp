import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InventoryEntity } from './inventory.entity';
import { TenantRlsService } from '../tenant/tenant-rls.service';
import { ClsService } from 'nestjs-cls';

@Injectable()
export class InventoryService {
  constructor(
    @InjectRepository(InventoryEntity)
    private inventoryRepository: Repository<InventoryEntity>, // Tambahkan injector TypeORM
    private readonly rlsService: TenantRlsService,
    private readonly cls: ClsService,
  ) {}

  // ... (BIARKAN FUNGSI getInventory() BAWAAN ANDA DI SINI) ...
  async getInventory() {
    return this.rlsService.execute(async (manager) => {
      return manager.query(`
        SELECT id, name, stock_qty, min_stock_alert, unit
        FROM inventory ORDER BY name ASC
      `);
    });
  }

  // ... (BIARKAN FUNGSI deductInventoryViaBOM() BAWAAN ANDA DI SINI) ...

  // === TAMBAHKAN FUNGSI BARU INI DI BAWAHNYA ===
  async adjustStock(sku: string, amount: number, action: 'add' | 'reduce') {
    let item = await this.inventoryRepository.findOne({ where: { sku } });

    // Fitur Otomatis: Buat barang kalau belum terdaftar
    if (!item) {
      item = this.inventoryRepository.create({
        sku: sku.toUpperCase(),
        name: `Kopi / Bahan ${sku}`,
        stock_qty: 0,
        min_stock_alert: 5,
        unit: 'kg'
      });
      await this.inventoryRepository.save(item);
    }

    if (action === 'add') {
      item.stock_qty += amount;
    } else if (action === 'reduce') {
      if (item.stock_qty < amount) {
        throw new BadRequestException(`Stok gagal dikurangi! Sisa stok: ${item.stock_qty}`);
      }
      item.stock_qty -= amount;
    }

    await this.inventoryRepository.save(item);

    return {
      message: `Berhasil ${action} stok untuk ${item.name}`,
      data: item,
    };
  }
}