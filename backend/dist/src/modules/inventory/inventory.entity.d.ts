import { TenantEntity } from '../tenant/tenant.entity';
export declare class InventoryEntity {
    id: string;
    sku: string;
    name: string;
    stock_qty: number;
    min_stock_alert: number;
    unit: string;
    created_at: Date;
    updated_at: Date;
    tenant: TenantEntity;
}
