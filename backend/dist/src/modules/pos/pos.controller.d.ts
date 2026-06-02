import { PosService } from './pos.service';
export declare class PosController {
    private readonly posService;
    constructor(posService: PosService);
    syncOrders(body: {
        orders: any[];
    }): Promise<{
        synced_ids: string[];
    }>;
}
