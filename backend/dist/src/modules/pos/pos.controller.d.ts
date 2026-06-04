import { PosService } from './pos.service';
export declare class PosController {
    private readonly posService;
    constructor(posService: PosService);
    syncOrders(body: {
        orders: any[];
    }): Promise<{
        synced_ids: string[];
    }>;
    testCreateOrder(body: {
        tenant_id: string;
        cashier_id: string;
        total_amount: number;
        payment_method: string;
    }): Promise<{
        message: string;
        data: import("./order.entity").OrderEntity;
    }>;
}
