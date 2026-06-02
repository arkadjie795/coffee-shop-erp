import { HrisService } from './hris.service';
export declare class HrisController {
    private readonly hrisService;
    constructor(hrisService: HrisService);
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
