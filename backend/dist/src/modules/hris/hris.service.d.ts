import { Repository } from 'typeorm';
import { TenantRlsService } from '../tenant/tenant-rls.service';
import { ClsService } from 'nestjs-cls';
import { EmployeeEntity } from './employee.entity';
export declare class HrisService {
    private readonly cls;
    private readonly rlsService;
    private employeeRepository;
    constructor(cls: ClsService, rlsService: TenantRlsService, employeeRepository: Repository<EmployeeEntity>);
    createEmployee(name: string, position: string, pin_code: string, tenant_id: string): Promise<{
        message: string;
        data: EmployeeEntity;
    }>;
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
