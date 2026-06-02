import { TenantRlsService } from './tenant-rls.service';
import { ClsService } from 'nestjs-cls';
export declare class TenantService {
    private readonly rlsService;
    private readonly cls;
    constructor(rlsService: TenantRlsService, cls: ClsService);
    getCurrentTenant(): Promise<any>;
}
