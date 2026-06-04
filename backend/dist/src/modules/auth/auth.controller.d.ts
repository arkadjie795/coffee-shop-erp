import { AuthService } from './auth.service';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(body: any): Promise<{
        message: string;
        user: {
            id: string;
            email: string;
        };
        token: string;
    }>;
}
