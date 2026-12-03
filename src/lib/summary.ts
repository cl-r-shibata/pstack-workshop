import { db } from "../db/client.ts";

export type UserTotal = { userId: number; total: number; count: number };

/** 承認済みの経費を、指定した月(YYYY-MM)についてユーザーごとに集計する。 */
export function monthlyTotals(month: string): UserTotal[] {
  const rows = db
    .prepare(
      `SELECT user_id, SUM(amount) AS total, COUNT(*) AS count
         FROM expenses
        WHERE status = 'approved' AND spent_on LIKE ?
        GROUP BY user_id`,
    )
    .all(`${month}-%`);

  return rows.map((r) => ({
    userId: Number(r.user_id),
    total: Number(r.total),
    count: Number(r.count),
  }));
}
