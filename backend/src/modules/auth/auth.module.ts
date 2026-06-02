import { Module, Global } from '@nestjs/common'; // 1. Tambahkan Global di sini
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
// ... import lainnya

@Global() // 2. WAJIB ADA: Jadikan modul ini global
@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'rahasia-erp-kopi',
      signOptions: { expiresIn: '1d' },
    }),
    // ... import lainnya
  ],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [JwtModule], 
})
export class AuthModule {}