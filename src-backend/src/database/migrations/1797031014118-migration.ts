import { UserSchema } from '@/users/user.schema.js';
import { PasswordHasher } from '@nestjs/authentication';
import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1797031014118 implements MigrationInterface {
  name = 'Migration1797031014118';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "users" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "username" varchar NOT NULL, "passwordHash" text NOT NULL, CONSTRAINT "UQ_fe0bb3f6520ee0469504521e710" UNIQUE ("username"))`,
    );
    const users = queryRunner.manager.getRepository(UserSchema);
    const hasher = new PasswordHasher();

    await users.insert({
      username: 'dev',
      passwordHash: await hasher.hash('dev'),
    });
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "users"`);
  }
}
