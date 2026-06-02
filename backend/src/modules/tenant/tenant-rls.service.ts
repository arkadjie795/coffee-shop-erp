import { Injectable } from '@nestjs/common';

import {
  DataSource,
  EntityManager,
} from 'typeorm';

import { ClsService } from 'nestjs-cls';

@Injectable()
export class TenantRlsService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly cls: ClsService,
  ) {}

  async execute<T>(
    operation: (
      manager: EntityManager,
    ) => Promise<T>,
  ): Promise<T> {
    const tenantId =
      this.cls.get('tenantId');

    return this.dataSource.transaction(
      async (manager) => {
        if (tenantId) {
          await manager.query(
            `SET LOCAL app.current_tenant = '${tenantId}';`,
          );
        }

        return operation(manager);
      },
    );
  }
}