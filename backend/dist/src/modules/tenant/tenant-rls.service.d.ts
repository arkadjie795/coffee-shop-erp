import { DataSource, EntityManager } from 'typeorm';
import { ClsService } from 'nestjs-cls';
export declare class TenantRlsService {
    private readonly dataSource;
    private readonly cls;
    constructor(dataSource: DataSource, cls: ClsService);
    execute<T>(operation: (manager: EntityManager) => Promise<T>): Promise<T>;
}
