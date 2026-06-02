import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import { DataSource } from 'typeorm';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly dataSource: DataSource,
  ) {}

  async login(
    email: string,
    password_hash: string,
  ) {
    const users = await this.dataSource.query(
      `
      SELECT
        id,
        tenant_id,
        role,
        password_hash
      FROM users
      WHERE email = $1
      `,
      [email],
    );

    if (!users || users.length === 0) {
      throw new UnauthorizedException(
        'Email atau password salah',
      );
    }

    const user = users[0];

    if (user.password_hash !== password_hash) {
      throw new UnauthorizedException(
        'Email atau password salah',
      );
    }

    const payload = {
      sub: user.id,
      tenantId: user.tenant_id,
      role: user.role,
    };

    return {
      access_token:
        await this.jwtService.signAsync(payload),

      role: user.role,

      tenant_id: user.tenant_id,
    };
  }
}