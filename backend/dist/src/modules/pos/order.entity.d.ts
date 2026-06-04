import { TenantEntity } from '../tenant/tenant.entity';
import { EmployeeEntity } from '../hris/employee.entity';
export declare class OrderEntity {
    id: string;
    total_amount: number;
    payment_method: string;
    synced_at: Date;
    created_at: Date;
    updated_at: Date;
    tenant: TenantEntity;
    cashier: EmployeeEntity;
}
