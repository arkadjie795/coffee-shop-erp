import { Module, Global } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // <-- Impor TypeORM
import { TenantEntity } from './tenant.entity'; // <-- Impor Entity
import { TenantController } from './tenant.controller';
import { TenantService } from './tenant.service';
import { TenantRlsService } from './tenant-rls.service';
import { AuthModule } from '../auth/auth.module';

@Global()
@Module({
 imports: [
   AuthModule,
   TypeOrmModule.forFeature([TenantEntity]) // <-- Daftarkan ke TypeORM
 ],
 controllers: [TenantController],
 providers: [TenantService, TenantRlsService],
 exports: [TenantService, TenantRlsService]
})
export class TenantModule {}