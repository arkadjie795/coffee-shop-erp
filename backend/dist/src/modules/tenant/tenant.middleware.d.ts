import { NestMiddleware } from '@nestjs/common';
import { ClsService } from 'nestjs-cls';
import { Request, Response, NextFunction } from 'express';
export declare class TenantMiddleware implements NestMiddleware {
    private readonly cls;
    constructor(cls: ClsService);
    use(req: Request, res: Response, next: NextFunction): void;
}
