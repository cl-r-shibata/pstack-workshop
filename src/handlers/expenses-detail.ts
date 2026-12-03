import { db } from "../db/client.ts";
import { json, notFound } from "../http.ts";

export function getExpense(_request: Request, params: Record<string, string>): Response {
  const id = Number(params.id);

  const expense = db
    .prepare("SELECT id, user_id, title, amount, status, spent_on FROM expenses WHERE id = ?")
    .get(id);
  if (!expense) return notFound();

  const comments = db
    .prepare("SELECT id, author_id, body FROM comments WHERE expense_id = ? ORDER BY id")
    .all(id);

  return json({
    id: expense.id,
    userId: expense.user_id,
    title: expense.title,
    amount: expense.amount,
    status: expense.status,
    spentOn: expense.spent_on,
    comments: comments.map((c) => ({ id: c.id, authorId: c.author_id, body: c.body })),
  });
}
