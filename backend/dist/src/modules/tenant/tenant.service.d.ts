import { Repository } from 'typeorm';
import { TenantRlsService } from './tenant-rls.service';
import { ClsService } from 'nestjs-cls';
import { TenantEntity } from './tenant.entity';
export declare class TenantService {
    private tenantRepository;
    private readonly rlsService;
    private readonly cls;
    constructor(tenantRepository: Repository<TenantEntity>, // <-- Suntikan mesin TypeORM
    rlsService: TenantRlsService, cls: ClsService);
    getCurrentTenant(): Promise<any>;
    createTenant(name: string, domain: string): Promise<{
        message: string;
        data: TenantEntity;
    }>;
}
