import { Repository } from 'typeorm';
import { InventoryEntity } from './inventory.entity';
import { TenantRlsService } from '../tenant/tenant-rls.service';
import { ClsService } from 'nestjs-cls';
export declare class InventoryService {
    private inventoryRepository;
    private readonly rlsService;
    private readonly cls;
    constructor(inventoryRepository: Repository<InventoryEntity>, // Tambahkan injector TypeORM
    rlsService: TenantRlsService, cls: ClsService);
    getInventory(): Promise<any>;
    adjustStock(sku: string, amount: number, action: 'add' | 'reduce'): Promise<{
        message: string;
        data: InventoryEntity;
    }>;
}
