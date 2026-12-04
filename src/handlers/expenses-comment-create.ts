import { db } from "../db/client.ts";
import { badRequest, json, notFound } from "../http.ts";

export async function createExpenseComment(
  request: Request,
  params: Record<string, string>,
): Promise<Response> {
  const expenseId = Number(params.id);

  const expense = db.prepare("SELECT id FROM expenses WHERE id = ?").get(expenseId);
  if (!expense) return notFound();

  const payload = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!payload) return badRequest("JSON の本文が必要です");

  const { authorId, body } = payload;
  if (typeof authorId !== "number" || !Number.isInteger(authorId)) {
    return badRequest("authorId は整数で指定してください");
  }
  if (typeof body !== "string" || body.trim() === "") return badRequest("body は必須です");

  const author = db.prepare("SELECT id FROM users WHERE id = ?").get(authorId);
  if (!author) return badRequest("authorId のユーザーが存在しません");

  const result = db
    .prepare("INSERT INTO comments (expense_id, author_id, body) VALUES (?, ?, ?)")
    .run(expenseId, authorId, body);

  return json({ id: Number(result.lastInsertRowid) }, 201);
}
