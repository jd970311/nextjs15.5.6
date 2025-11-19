// 导入TRPC
import { initTRPC } from '@trpc/server';
// 创建TRPC实例
const t = initTRPC.create();
// 导出TRPC路由
export const router = t.router;
// 导出TRPC公共过程
export const publicProcedure = t.procedure;
// 创建TRPC路由
const appRouter = router({
  greeting: publicProcedure.query(() => 'hello tRPC v10!'),
});
// 导出TRPC路由类型
// This prevents us from importing server code on the client.
export type AppRouter = typeof appRouter;