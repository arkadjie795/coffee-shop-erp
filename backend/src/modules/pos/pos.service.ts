import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TenantRlsService } from '../tenant/tenant-rls.service';
import { ClsService } from 'nestjs-cls';
import { OrderEntity } from './order.entity';

@Injectable()
export class PosService {
  constructor(
    private readonly rlsService: TenantRlsService,
    private readonly cls: ClsService,
    @InjectRepository(OrderEntity)
    private orderRepository: Repository<OrderEntity>, // Suntikan TypeORM
  ) {}

  // ==========================================
  // FITUR 1: OFFLINE SYNC (BAWAAN ANDA)
  // ==========================================
  async syncOfflineOrders(orders: any[]) {
    return this.rlsService.execute(async (manager) => {
      const tenantId = this.cls.get('tenantId');
      const userId = this.cls.get('userId');
      const syncedIds: string[] = [];

      for (const order of orders) {
        try {
          await manager.query(
            `INSERT INTO orders (id, tenant_id, cashier_id, total_amount, payment_method, synced_at)
             VALUES ($1, $2, $3, $4, $5, NOW())
             ON CONFLICT (id) DO NOTHING`,
            [order.id, tenantId, userId, order.total_amount, order.payment_method],
          );
          syncedIds.push(order.id);
        } catch (error) {
          console.error('Gagal sync order:', order.id, error);
        }
      }
      return { synced_ids: syncedIds };
    });
  }

  // ==========================================
  // FITUR 2: TES REAL-TIME (UNTUK CURL TESTING)
  // ==========================================
  async createSingleOrder(tenantId: string, cashierId: string, totalAmount: number, paymentMethod: string) {
    const newOrder = this.orderRepository.create({
      tenant: { id: tenantId },
      cashier: { id: cashierId },
      total_amount: totalAmount,
      payment_method: paymentMethod,
      synced_at: new Date()
    });
    await this.orderRepository.save(newOrder);
    return {
      message: 'KA-CHING! 💸 Transaksi Berhasil',
      data: newOrder
    };
  }
}