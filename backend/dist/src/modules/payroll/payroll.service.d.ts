import { Repository } from 'typeorm';
import { TenantRlsService } from '../tenant/tenant-rls.service';
import { ClsService } from 'nestjs-cls';
import { PayrollEntity } from './payroll.entity';
export declare class PayrollService {
    private rlsService;
    private cls;
    private payrollRepository;
    constructor(rlsService: TenantRlsService, cls: ClsService, payrollRepository: Repository<PayrollEntity>);
    calculatePayroll(employeeId: string, startDate: string, endDate: string): Promise<{
        message: string;
        data: PayrollEntity;
    }>;
}
