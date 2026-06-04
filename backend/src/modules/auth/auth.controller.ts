import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() body: any) {
    // Melempar email dan password ke dapur (Service) untuk diproses
    return this.authService.login(body.email, body.password);
  }
}