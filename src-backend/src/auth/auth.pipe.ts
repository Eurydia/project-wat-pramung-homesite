import { Injectable, type PipeTransform } from '@nestjs/common';
import type { PublicUser } from '../users/user.schema.js';
import { AuthService } from './auth.service.js';

@Injectable()
export class AuthPipe implements PipeTransform<
  string | undefined,
  Promise<PublicUser>
> {
  constructor(private readonly auth: AuthService) {}

  transform(token: string | undefined): Promise<PublicUser> {
    return this.auth.authenticate(token);
  }
}
