import { TenantService } from './tenant.service';
export declare class TenantController {
    private readonly tenantService;
    constructor(tenantService: TenantService);
    getTenantInfo(): Promise<any>;
    createTenant(body: {
        name: string;
        domain: string;
    }): Promise<{
        message: string;
        data: import("./tenant.entity").TenantEntity;
    }>;
}
