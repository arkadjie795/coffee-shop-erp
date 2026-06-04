import { SupplierService } from './supplier.service';
export declare class SupplierController {
    private readonly supplierService;
    constructor(supplierService: SupplierService);
    createSupplier(body: {
        name: string;
        contact_person: string;
        phone_number: string;
    }): Promise<{
        message: string;
        data: import("./supplier.entity").SupplierEntity;
    }>;
    triggerPO(body: {
        supplier_phone: string;
        delivery_address: string;
        tenant_id: string;
    }): Promise<{
        message: string;
        po_number: string;
        items_ordered: any;
    }>;
}
