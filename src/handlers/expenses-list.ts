import { db } from "../db/client.ts";
import { json } from "../http.ts";

export function listExpenses(request: Request): Response {
  const userId = new URL(request.url).searchParams.get("userId");

  let rows;
  if (userId) {
    rows = db
      .prepare(
        "SELECT id, user_id, title, amount, status, spent_on FROM expenses WHERE user_id = ? ORDER BY spent_on DESC, id DESC",
      )
      .all(Number(userId));
  } else {
    rows = db
      .prepare(
        "SELECT id, user_id, title, amount, status, spent_on FROM expenses ORDER BY spent_on DESC, id DESC",
      )
      .all();
  }

  return json(
    rows.map((r) => ({
      id: r.id,
      userId: r.user_id,
      title: r.title,
      amount: r.amount,
      status: r.status,
      spentOn: r.spent_on,
    })),
  );
}
