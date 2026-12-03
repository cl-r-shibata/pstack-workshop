import { db } from "../db/client.ts";
import { conflict, json, notFound } from "../http.ts";

export function approveExpense(_request: Request, params: Record<string, string>): Response {
  const id = Number(params.id);

  const expense = db.prepare("SELECT id, status FROM expenses WHERE id = ?").get(id);
  if (!expense) return notFound();
  if (expense.status !== "pending") return conflict("承認待ちの経費だけ承認できます");

  db.prepare("UPDATE expenses SET status = 'approved' WHERE id = ?").run(id);

  return json({ id, status: "approved" });
}
