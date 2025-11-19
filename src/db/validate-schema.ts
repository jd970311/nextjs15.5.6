import { createSelectSchema, createUpdateSchema } from 'drizzle-zod';
import { users } from './schema';
// 创建用户选择模式
export const userSchema = createSelectSchema(users, {
  email: (schema) => schema.email(),
});

// 创建用户更新模式
export const userUpdateSchema = createUpdateSchema(users, {
  email: (schema) => schema.email(),
});
