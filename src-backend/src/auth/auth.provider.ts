import {
  Injectable,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import {
  AuthenticationRegistry,
  CredentialProvider,
} from '@nestjs/authentication';
import { AuthService } from './auth.service.js';

@Injectable()
export class AuthProvider implements CredentialProvider {
  constructor(
    private readonly authService: AuthService,
    registry: AuthenticationRegistry,
  ) {
    registry.registerProvider(this);
  }

  async authenticate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();

    const token = request.headers.cookie
      ?.split(';')
      .map((cookie: string) => cookie.trim())
      .find((cookie: string) => cookie.startsWith('access_token='))
      ?.slice('access_token='.length);

    if (!token) {
      return null;
    }

    try {
      const user = await this.authService.authenticate(token);
      return { user };
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        return null;
      }
      throw error;
    }
  }
}
