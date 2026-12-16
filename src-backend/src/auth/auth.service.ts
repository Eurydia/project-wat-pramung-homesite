import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PasswordHasher } from '@nestjs/authentication';
import { UserModel, UserSchema } from '@/users/user.schema.js';
import { LoginDto } from './dtos/login.dto.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserSchema)
    private readonly users: Repository<UserModel>,
    private readonly jwt: JwtService,
    private readonly pwHasher: PasswordHasher,
  ) {}

  async login({ username, password }: LoginDto) {
    const user = await this.users.findOne({
      where: { username },
      select: { id: true, passwordHash: true },
    });

    const valid = await this.pwHasher.verify(password, user?.passwordHash);

    if (!user || !valid) {
      throw new UnauthorizedException('Invalid username or password');
    }

    return this.jwt.signAsync({ sub: String(user.id) });
  }

  async authenticate(token?: string) {
    if (!token) {
      throw new UnauthorizedException();
    }

    let claims: { sub?: string };
    try {
      claims = await this.jwt.verifyAsync<{ sub?: string }>(token);
    } catch {
      throw new UnauthorizedException();
    }

    const id = Number(claims.sub);
    if (!Number.isSafeInteger(id) || id < 1) {
      throw new UnauthorizedException();
    }

    const user = await this.users.findOne({
      where: { id },
      select: { id: true, username: true },
    });

    if (!user) {
      throw new UnauthorizedException();
    }
    return user;
  }
}
