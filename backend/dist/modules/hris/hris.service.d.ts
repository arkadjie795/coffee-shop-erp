import { TenantRlsService } from '../tenant/tenant-rls.service';
import { ClsService } from 'nestjs-cls';
export declare class HrisService {
    private readonly cls;
    private readonly rlsService;
    constructor(cls: ClsService, rlsService: TenantRlsService);
    private generateTOTP;
    private calculateDistance;
    getDynamicQR(): Promise<{
        qr_token: string;
        expires_in: number;
    }>;
    submitAttendance(token: string, lat: number, lng: number, isMocked: boolean): Promise<{
        message: string;
        data: any;
    }>;
}
