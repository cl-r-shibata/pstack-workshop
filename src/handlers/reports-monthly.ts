import { db } from "../db/client.ts";
import { badRequest, json } from "../http.ts";
import { monthlyTotals } from "../lib/summary.ts";

export function monthlyReport(request: Request): Response {
  const month = new URL(request.url).searchParams.get("month");
  if (!month || !/^\d{4}-\d{2}$/.test(month)) {
    return badRequest("month は YYYY-MM で指定してください");
  }

  const users = db.prepare("SELECT id, name FROM users ORDER BY id").all();
  const totals = new Map(monthlyTotals(month).map((t) => [t.userId, t]));

  return json(
    users.map((u) => ({
      userId: u.id,
      name: u.name,
      total: totals.get(Number(u.id))?.total ?? 0,
      count: totals.get(Number(u.id))?.count ?? 0,
    })),
  );
}
