import { db } from "./client.ts";

export function seed(): void {
  db.exec(`
    INSERT INTO tenants (id, name) VALUES (1, 'あおば商事');

    INSERT INTO users (id, tenant_id, name) VALUES
      (1, 1, '佐藤'),
      (2, 1, '鈴木'),
      (3, 1, '高橋');

    INSERT INTO expenses (id, tenant_id, user_id, title, amount, status, spent_on) VALUES
      (1, 1, 1, '新幹線 東京-大阪',   14720, 'approved', '2026-11-04'),
      (2, 1, 1, '会食 取引先',        18000, 'pending',  '2026-11-12'),
      (3, 1, 2, '書籍 設計の本',       3520, 'approved', '2026-11-20'),
      (4, 1, 2, 'タクシー 深夜',       4200, 'pending',  '2026-12-01'),
      (5, 1, 3, '展示会 出展料',     220000, 'approved', '2026-11-08'),
      (6, 1, 3, '宿泊 名古屋',        9800, 'pending',  '2026-11-09');

    INSERT INTO comments (id, expense_id, author_id, body) VALUES
      (1, 2, 2, '参加者の人数を追記してください'),
      (2, 6, 3, '領収書は後日提出します');
  `);
}
