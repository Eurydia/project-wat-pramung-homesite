import { UserSchema } from '../src/users/user.schema.js';
import { DataSource } from 'typeorm';

export default new DataSource({
  type: 'better-sqlite3',
  database: './test.sqlite',
  entities: [UserSchema],
  synchronize: false,
});
