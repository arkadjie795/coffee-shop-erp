import { Repository } from 'typeorm';
import { TenantRlsService } from '../tenant/tenant-rls.service';
import { ClsService } from 'nestjs-cls';
import { OrderEntity } from './order.entity';
export declare class PosService {
    private readonly rlsService;
    private readonly cls;
    private orderRepository;
    constructor(rlsService: TenantRlsService, cls: ClsService, orderRepository: Repository<OrderEntity>);
    syncOfflineOrders(orders: any[]): Promise<{
        synced_ids: string[];
    }>;
    createSingleOrder(tenantId: string, cashierId: string, totalAmount: number, paymentMethod: string): Promise<{
        message: string;
        data: OrderEntity;
    }>;
}
