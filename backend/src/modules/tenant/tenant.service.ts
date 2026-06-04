import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TenantRlsService } from './tenant-rls.service';
import { ClsService } from 'nestjs-cls';
import { TenantEntity } from './tenant.entity';

@Injectable()
export class TenantService {
  constructor(
    @InjectRepository(TenantEntity)
    private tenantRepository: Repository<TenantEntity>, // <-- Suntikan mesin TypeORM
    private readonly rlsService: TenantRlsService,
    private readonly cls: ClsService,
  ) {}

  // === FUNGSI BAWAAN ANDA YANG SUPER CANGGIH (JANGAN DIUBAH) ===
  async getCurrentTenant() {
    return this.rlsService.execute(async (manager) => {
      const tenantId = this.cls.get('tenantId');
      const result = await manager.query(
        `SELECT id, name, created_at FROM tenants WHERE id = $1`,
        [tenantId],
      );

      if (!result || result.length === 0) {
        throw new NotFoundException('Cabang/Tenant tidak ditemukan');
      }
      return result[0];
    });
  }

  // === TAMBAHAN FUNGSI UNTUK BIKIN CABANG BARU ===
  async createTenant(name: string, domain: string) {
    const existingTenant = await this.tenantRepository.findOne({ where: { domain } });
    if (existingTenant) {
      throw new ConflictException(`Cabang dengan domain ${domain} sudah ada, coy!`);
    }

    const newTenant = this.tenantRepository.create({ name, domain });
    await this.tenantRepository.save(newTenant);

    return {
      message: 'Berhasil mendaftarkan cabang baru!',
      data: newTenant,
    };
  }
}