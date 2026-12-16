import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventsModule } from './events/events.module.js';
import { AuthModule } from './auth/auth.module.js';
import { ConfigModule } from '@nestjs/config';
import path from 'path';
import { AuthenticationModule } from '@nestjs/authentication';
import { UserSchema } from './users/user.schema.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: './test.sqlite',
      autoLoadEntities: true,
      entities: [UserSchema],
      migrationsRun: true,
      migrations: [`${import.meta.dirname}/database/migrations/*{.ts,.js}`],
      synchronize: true,
    }),
    AuthenticationModule.forRoot({
      session: {
        absoluteTtl: '14d',
        idleTtl: '3d',
      },
    }),
    EventsModule,
    AuthModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
