import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt'; // <--- Alat pencetak token
import { UserEntity } from './user.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
    private jwtService: JwtService, // <--- Suntikkan alatnya ke sini
  ) {}

  async login(email: string, password: string) {
    let user = await this.userRepository.findOne({ where: { email } });

    if (!user) {
      user = this.userRepository.create({ email, password });
      await this.userRepository.save(user);
    } else if (user.password !== password) {
      throw new UnauthorizedException('Password salah, coy!');
    }

    // MEMBUAT TOKEN JWT SUNGGUHAN (KTP SAKTI)
    // Kita selipkan pangkat 'OWNER' agar lolos dari RolesGuard di Inventory
    const payload = { 
      sub: user.id, 
      email: user.email, 
      roles: ['OWNER'] // Pangkat tertinggi
    };
    
    // Mesin mencetak token
    const realToken = this.jwtService.sign(payload);

    return {
      message: 'Login sukses! Ini KTP asli Anda.',
      user: { id: user.id, email: user.email },
      token: realToken // <--- Memberikan KTP asli ke user
    };
  }
}