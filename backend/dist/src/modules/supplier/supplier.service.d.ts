import { TenantRlsService } from '../tenant/tenant-rls.service';
import { ClsService } from 'nestjs-cls';
export declare class SupplierService {
    private readonly rlsService;
    private readonly cls;
    constructor(rlsService: TenantRlsService, cls: ClsService);
    generateAndSendPO(supplierPhone: string, deliveryAddress: string): Promise<{
        message: string;
        po_number: string;
        items_ordered: any;
    }>;
}
