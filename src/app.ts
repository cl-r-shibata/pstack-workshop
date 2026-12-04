import { notFound } from "./http.ts";
import { listExpenses } from "./handlers/expenses-list.ts";
import { getExpense } from "./handlers/expenses-detail.ts";
import { createExpense } from "./handlers/expenses-create.ts";
import { approveExpense } from "./handlers/expenses-approve.ts";
import { createExpenseComment } from "./handlers/expenses-comment-create.ts";
import { monthlyReport } from "./handlers/reports-monthly.ts";
import { listUsers } from "./handlers/users-list.ts";

type Params = Record<string, string>;
type Handler = (request: Request, params: Params) => Response | Promise<Response>;

const routes: [method: string, pattern: RegExp, handler: Handler][] = [
  ["GET", /^\/expenses$/, listExpenses],
  ["POST", /^\/expenses$/, createExpense],
  ["GET", /^\/expenses\/(?<id>\d+)$/, getExpense],
  ["POST", /^\/expenses\/(?<id>\d+)\/approve$/, approveExpense],
  ["POST", /^\/expenses\/(?<id>\d+)\/comments$/, createExpenseComment],
  ["GET", /^\/reports\/monthly$/, monthlyReport],
  ["GET", /^\/users$/, listUsers],
];

export async function handle(request: Request): Promise<Response> {
  const { pathname } = new URL(request.url);
  for (const [method, pattern, handler] of routes) {
    if (request.method !== method) continue;
    const match = pattern.exec(pathname);
    if (match) return handler(request, match.groups ?? {});
  }
  return notFound();
}
