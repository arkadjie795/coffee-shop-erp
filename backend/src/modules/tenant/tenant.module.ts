import { Module, Global } from '@nestjs/common';
import { TenantController } from './tenant.controller';
import { TenantService } from './tenant.service';
import { TenantRlsService } from './tenant-rls.service';
import { AuthModule } from '../auth/auth.module'; // 1. Impor AuthModule (Sesuaikan path-nya jika folder auth ada di tempat lain)

@Global()
@Module({
 imports: [AuthModule], // 2. TAMBAHKAN INI: Membuka gerbang agar TenantModule bisa membaca JwtService
 controllers: [TenantController],
 providers: [TenantService, TenantRlsService],
 exports: [TenantService, TenantRlsService]
})
export class TenantModule {}