import { EmployeeEntity } from '../hris/employee.entity';
import { InventoryEntity } from '../inventory/inventory.entity';
export declare class TenantEntity {
    id: string;
    name: string;
    domain: string;
    created_at: Date;
    updated_at: Date;
    employees: EmployeeEntity[];
    inventoryItems: InventoryEntity[];
}
