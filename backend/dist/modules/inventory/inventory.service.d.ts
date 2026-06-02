import { TenantRlsService } from '../tenant/tenant-rls.service';
import { ClsService } from 'nestjs-cls';
export declare class InventoryService {
    private readonly rlsService;
    private readonly cls;
    constructor(rlsService: TenantRlsService, cls: ClsService);
    getInventory(): Promise<any>;
    deductInventoryViaBOM(productId: string, quantityToDeduct: number): Promise<any>;
}
