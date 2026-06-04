import { PayrollEntity } from '../payroll/payroll.entity';
import { TenantEntity } from '../tenant/tenant.entity';
export declare class EmployeeEntity {
    id: string;
    name: string;
    position: string;
    pin_code: string;
    hourly_rate: number;
    created_at: Date;
    updated_at: Date;
    payrolls: PayrollEntity[];
    tenant: TenantEntity;
}
