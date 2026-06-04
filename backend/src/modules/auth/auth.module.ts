import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt'; // <--- Ini alat yang dicari satpam
import { UserEntity } from './user.entity';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

@Module({
  imports: [
    // 1. Mendaftarkan tabel users
    TypeOrmModule.forFeature([UserEntity]),
    
    // 2. Menambahkan alat JWT secara Global agar HrisModule dll tidak error
    JwtModule.register({
      global: true, 
      secret: 'rahasia_super_kuat_123', // Harus sama dengan JWT_SECRET di .env
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}