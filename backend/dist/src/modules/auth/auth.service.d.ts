import { JwtService } from '@nestjs/jwt';
import { DataSource } from 'typeorm';
export declare class AuthService {
    private readonly jwtService;
    private readonly dataSource;
    constructor(jwtService: JwtService, dataSource: DataSource);
    login(email: string, password_hash: string): Promise<{
        access_token: string;
        role: any;
        tenant_id: any;
    }>;
}
