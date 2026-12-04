import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { call, freshDb } from "./helpers.ts";

beforeEach(freshDb);

test("GET /expenses は新しい順に一覧を返す", async () => {
  const { status, body } = await call("GET", "/expenses");
  assert.equal(status, 200);
  assert.equal(body.length, 6);
  assert.deepEqual(body[0], {
    id: 4,
    userId: 2,
    title: "タクシー 深夜",
    amount: 4200,
    status: "pending",
    spentOn: "2026-12-01",
  });
});

test("GET /expenses?userId= はユーザーで絞り込む", async () => {
  const { body } = await call("GET", "/expenses?userId=1");
  assert.deepEqual(body.map((e: any) => e.id), [2, 1]);
});

test("GET /expenses/:id はコメントつきで返す", async () => {
  const { status, body } = await call("GET", "/expenses/2");
  assert.equal(status, 200);
  assert.equal(body.title, "会食 取引先");
  assert.deepEqual(body.comments, [
    { id: 1, authorId: 2, body: "参加者の人数を追記してください" },
  ]);
});

test("GET /expenses/:id は存在しなければ 404", async () => {
  assert.equal((await call("GET", "/expenses/999")).status, 404);
});

test("POST /expenses は承認待ちで作成する", async () => {
  const created = await call("POST", "/expenses", {
    userId: 1,
    title: "電車 品川-横浜",
    amount: 310,
    spentOn: "2026-12-02",
  });
  assert.equal(created.status, 201);
  const fetched = await call("GET", `/expenses/${created.body.id}`);
  assert.equal(fetched.body.status, "pending");
  assert.equal(fetched.body.amount, 310);
});

test("POST /expenses は不正な金額を 400 にする", async () => {
  const { status } = await call("POST", "/expenses", {
    userId: 1,
    title: "x",
    amount: -1,
    spentOn: "2026-12-02",
  });
  assert.equal(status, 400);
});

test("POST /expenses/:id/approve は承認待ちを承認する", async () => {
  assert.equal((await call("POST", "/expenses/2/approve")).status, 200);
  assert.equal((await call("GET", "/expenses/2")).body.status, "approved");
});

test("POST /expenses/:id/approve は承認済みなら 409", async () => {
  assert.equal((await call("POST", "/expenses/1/approve")).status, 409);
});

test("POST /expenses/:id/comments はコメントを追加して 201 で id を返す", async () => {
  const created = await call("POST", "/expenses/1/comments", {
    authorId: 2,
    body: "金額を確認しました",
  });
  assert.equal(created.status, 201);
  assert.deepEqual(Object.keys(created.body), ["id"]);
  assert.equal(typeof created.body.id, "number");

  const fetched = await call("GET", "/expenses/1");
  assert.deepEqual(fetched.body.comments, [
    { id: created.body.id, authorId: 2, body: "金額を確認しました" },
  ]);
});

test("POST /expenses/:id/comments は経費が存在しなければ 404", async () => {
  const { status } = await call("POST", "/expenses/999/comments", { authorId: 1, body: "x" });
  assert.equal(status, 404);
});

test("POST /expenses/:id/comments は本文が不正なら 400", async () => {
  for (const payload of [
    { body: "x" },
    { authorId: "1", body: "x" },
    { authorId: 1 },
    { authorId: 1, body: "" },
    { authorId: 1, body: "   " },
    { authorId: 999, body: "x" },
  ]) {
    const { status } = await call("POST", "/expenses/1/comments", payload);
    assert.equal(status, 400, JSON.stringify(payload));
  }
  assert.deepEqual((await call("GET", "/expenses/1")).body.comments, []);
});
