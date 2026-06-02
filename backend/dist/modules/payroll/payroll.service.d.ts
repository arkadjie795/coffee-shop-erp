import { TenantRlsService } from '../tenant/tenant-rls.service';
import { ClsService } from 'nestjs-cls';
export declare class PayrollService {
    private readonly rlsService;
    private readonly cls;
    constructor(rlsService: TenantRlsService, cls: ClsService);
    calculatePayroll(userId: string, startDate: string, endDate: string): Promise<{
        user_id: string;
        period: {
            start: string;
            end: string;
        };
        total_hours_normal: string;
        total_hours_overtime: string;
        base_pay: number;
        overtime_pay: number;
        total_salary: number;
    }>;
}
