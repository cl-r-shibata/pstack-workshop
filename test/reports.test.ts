import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { call, freshDb } from "./helpers.ts";

beforeEach(freshDb);

test("GET /reports/monthly は承認済みをユーザーごとに集計する", async () => {
  const { status, body } = await call("GET", "/reports/monthly?month=2026-11");
  assert.equal(status, 200);
  assert.deepEqual(body, [
    { userId: 1, name: "佐藤", total: 14720, count: 1 },
    { userId: 2, name: "鈴木", total: 3520, count: 1 },
    { userId: 3, name: "高橋", total: 220000, count: 1 },
  ]);
});

test("GET /reports/monthly は month が不正なら 400", async () => {
  assert.equal((await call("GET", "/reports/monthly?month=2026")).status, 400);
});

test("GET /users は一覧を返す", async () => {
  const { body } = await call("GET", "/users");
  assert.deepEqual(body, [
    { id: 1, name: "佐藤" },
    { id: 2, name: "鈴木" },
    { id: 3, name: "高橋" },
  ]);
});
