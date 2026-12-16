import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AUTH_TTL_SECONDS } from './auth.constant.js';
import { AuthController } from './auth.controller.js';
import { AuthPipe } from './auth.pipe.js';
import { AuthService } from './auth.service.js';
import { UserSchema } from '@/users/user.schema.js';
import { AuthProvider } from './auth.provider.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserSchema]),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.getOrThrow<string>('JWT_SECRET'),
        signOptions: { expiresIn: AUTH_TTL_SECONDS },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, AuthPipe, AuthProvider],
  exports: [AuthService, AuthPipe],
})
export class AuthModule {}
