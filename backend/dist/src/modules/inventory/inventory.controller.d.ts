import { InventoryService } from './inventory.service';
export declare class InventoryController {
    private readonly inventoryService;
    constructor(inventoryService: InventoryService);
    getAllInventory(): Promise<any>;
    adjustStock(body: {
        sku: string;
        amount: number;
        action: 'add' | 'reduce';
    }): Promise<{
        message: string;
        data: import("./inventory.entity").InventoryEntity;
    }>;
}
