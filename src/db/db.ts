// 导入drizzle-orm/postgres-js
import { drizzle } from 'drizzle-orm/postgres-js';
// import * as schema from './schema';
// 创建数据库连接
const db = drizzle(process.env.DATABASE_URL!);
// 导出数据库连接
export default db;
