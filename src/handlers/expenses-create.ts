import { db } from "../db/client.ts";
import { badRequest, json, notFound } from "../http.ts";

export async function createExpense(request: Request): Promise<Response> {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return badRequest("JSON の本文が必要です");

  const { userId, title, amount, spentOn } = body;
  if (typeof userId !== "number") return badRequest("userId は数値で指定してください");
  if (typeof title !== "string" || title === "") return badRequest("title は必須です");
  if (typeof amount !== "number" || !Number.isInteger(amount) || amount <= 0) {
    return badRequest("amount は正の整数で指定してください");
  }
  if (typeof spentOn !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(spentOn)) {
    return badRequest("spentOn は YYYY-MM-DD で指定してください");
  }

  const user = db.prepare("SELECT id, tenant_id FROM users WHERE id = ?").get(userId);
  if (!user) return notFound();

  const result = db
    .prepare(
      "INSERT INTO expenses (tenant_id, user_id, title, amount, spent_on) VALUES (?, ?, ?, ?, ?)",
    )
    .run(user.tenant_id, userId, title, amount, spentOn);

  return json({ id: Number(result.lastInsertRowid), status: "pending" }, 201);
}
