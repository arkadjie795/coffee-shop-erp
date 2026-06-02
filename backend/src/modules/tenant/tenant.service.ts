import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { TenantRlsService } from './tenant-rls.service';
import { ClsService } from 'nestjs-cls';

@Injectable()
export class TenantService {
  constructor(
    private readonly rlsService: TenantRlsService,
    private readonly cls: ClsService,
  ) {}

  async getCurrentTenant() {
    return this.rlsService.execute(
      async (manager) => {
        const tenantId =
          this.cls.get('tenantId');

        const result =
          await manager.query(
            `
            SELECT
              id,
              name,
              created_at
            FROM tenants
            WHERE id = $1
            `,
            [tenantId],
          );

        if (
          !result ||
          result.length === 0
        ) {
          throw new NotFoundException(
            'Cabang/Tenant tidak ditemukan',
          );
        }

        return result[0];
      },
    );
  }
}