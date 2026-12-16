import {
  Body,
  Controller,
  Cookies,
  Get,
  Header,
  HttpCode,
  Post,
  Res,
  ValidationPipe,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { AUTH_COOKIE, AUTH_TTL_SECONDS } from './auth.constant.js';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dtos/login.dto.js';
import { Public } from '@nestjs/authentication';
import { AuthPipe } from './auth.pipe.js';
import type { PublicUser } from '@/users/user.schema.js';

@Public()
@Controller('auth')
export class AuthController {
  constructor(
    private readonly auth: AuthService,
    private readonly adapterHost: HttpAdapterHost,
  ) {}

  @Post('login')
  @HttpCode(204)
  async login(
    @Body(new ValidationPipe({ whitelist: true })) dto: LoginDto,
    @Res() res: unknown,
  ) {
    const token = await this.auth.login(dto);

    this.adapterHost.httpAdapter.setCookie(res, AUTH_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: AUTH_TTL_SECONDS,
    });

    return this.adapterHost.httpAdapter.reply(res, { ok: true }, 200);
  }

  @Get('profile')
  @Header('Cache-Control', 'no-store')
  profile(@Cookies('access_token', AuthPipe) user: PublicUser) {
    return user;
  }

  @Post('logout')
  @HttpCode(204)
  logout(@Res({ passthrough: true }) res: unknown): void {
    this.adapterHost.httpAdapter.clearCookie(res, AUTH_COOKIE, { path: '/' });
  }
}
