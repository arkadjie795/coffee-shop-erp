import {
  Injectable,
  NestMiddleware,
} from '@nestjs/common';

import { ClsService } from 'nestjs-cls';

import {
  Request,
  Response,
  NextFunction,
} from 'express';

import * as jwt from 'jsonwebtoken';

@Injectable()
export class TenantMiddleware
  implements NestMiddleware
{
  constructor(
    private readonly cls: ClsService,
  ) {}

  use(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    const authHeader =
      req.headers.authorization;

    if (
      authHeader &&
      authHeader.startsWith('Bearer ')
    ) {
      const token = authHeader.split(' ')[1];

      try {
        const decoded: any = jwt.verify(
          token,
          process.env.JWT_SECRET ||
            'super_secret_key_123',
        );

        this.cls.set(
          'tenantId',
          decoded.tenantId,
        );

        this.cls.set(
          'userId',
          decoded.sub,
        );

        this.cls.set(
          'role',
          decoded.role,
        );
      } catch (e) {
        // Biarkan AuthGuard menangani token invalid
      }
    }

    next();
  }
}