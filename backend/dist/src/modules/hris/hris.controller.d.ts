import { HrisService } from './hris.service';
export declare class HrisController {
    private readonly hrisService;
    constructor(hrisService: HrisService);
    createEmployee(body: {
        name: string;
        position: string;
        pin_code: string;
        tenant_id: string;
    }): Promise<{
        message: string;
        data: import("./employee.entity").EmployeeEntity;
    }>;
    getQrToken(): Promise<{
        qr_token: string;
        expires_in: number;
    }>;
    scanQr(body: {
        token: string;
        lat: number;
        lng: number;
        isMocked: boolean;
    }): Promise<{
        message: string;
        data: any;
    }>;
}
