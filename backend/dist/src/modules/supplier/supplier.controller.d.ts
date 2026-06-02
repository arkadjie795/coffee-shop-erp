import { SupplierService } from './supplier.service';
export declare class SupplierController {
    private readonly supplierService;
    constructor(supplierService: SupplierService);
    triggerPurchaseOrder(body: {
        supplierPhone: string;
        deliveryAddress: string;
    }): Promise<{
        message: string;
        po_number: string;
        items_ordered: any;
    }>;
}
