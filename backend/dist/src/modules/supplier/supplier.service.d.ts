import { Repository } from 'typeorm';
import { TenantRlsService } from '../tenant/tenant-rls.service';
import { ClsService } from 'nestjs-cls';
import { SupplierEntity } from './supplier.entity';
export declare class SupplierService {
    private readonly rlsService;
    private readonly cls;
    private supplierRepository;
    constructor(rlsService: TenantRlsService, cls: ClsService, supplierRepository: Repository<SupplierEntity>);
    createSupplier(name: string, contactPerson: string, phoneNumber: string): Promise<{
        message: string;
        data: SupplierEntity;
    }>;
    generateAndSendPO(supplierPhone: string, deliveryAddress: string, overrideTenantId?: string): Promise<{
        message: string;
        po_number: string;
        items_ordered: any;
    }>;
}
