import { EntitySchema } from 'typeorm';

export interface UserModel {
  id: number;
  username: string;
  passwordHash: string;
}

export type PublicUser = Pick<UserModel, 'id' | 'username'>;

export const UserSchema = new EntitySchema<UserModel>({
  name: 'UserModel',
  tableName: 'users',
  columns: {
    id: { type: 'int', primary: true, generated: true },
    username: { type: 'varchar', unique: true },
    passwordHash: { type: 'text', select: false },
  },
});
