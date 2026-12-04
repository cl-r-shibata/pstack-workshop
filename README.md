# expense-api

経費申請の小さな API。Node 22.18 以上で動く。ビルドは不要で、TypeScript をそのまま実行する。

```bash
npm ci
npm run dev      # http://localhost:3000
npm run check    # 型チェック、lint、テスト
```

いまの利用は1社だけ。テーブルには `tenant_id` 列があるが、アプリはまだテナントを区別していない。

## エンドポイント

| メソッド | パス | 内容 |
|---|---|---|
| GET | /expenses | 経費の一覧。`?userId=` で絞り込み |
| POST | /expenses | 経費を作成 |
| GET | /expenses/:id | 経費の詳細とコメント |
| POST | /expenses/:id/approve | 経費を承認 |
| POST | /expenses/:id/comments | 経費にコメントを追加 |
| GET | /reports/monthly?month=YYYY-MM | 承認済み経費の月次集計 |
| GET | /users | ユーザーの一覧 |

## 構成

- `src/app.ts` ルーティング。`handle(request)` が入口
- `src/handlers/` エンドポイントごとの処理
- `src/db/` 接続、スキーマ、初期データ
- `test/` API を通したテスト
