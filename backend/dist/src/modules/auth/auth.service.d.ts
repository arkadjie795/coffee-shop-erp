import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { UserEntity } from './user.entity';
export declare class AuthService {
    private userRepository;
    private jwtService;
    constructor(userRepository: Repository<UserEntity>, jwtService: JwtService);
    login(email: string, password: string): Promise<{
        message: string;
        user: {
            id: string;
            email: string;
        };
        token: string;
    }>;
}
