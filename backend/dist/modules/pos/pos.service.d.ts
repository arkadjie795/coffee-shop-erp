import { TenantRlsService } from '../tenant/tenant-rls.service';
import { ClsService } from 'nestjs-cls';
export declare class PosService {
    private readonly rlsService;
    private readonly cls;
    constructor(rlsService: TenantRlsService, cls: ClsService);
    syncOfflineOrders(orders: any[]): Promise<{
        synced_ids: string[];
    }>;
}
