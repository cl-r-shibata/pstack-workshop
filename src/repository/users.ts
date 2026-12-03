import { db } from "../db/client.ts";

export type User = { id: number; name: string };

export function listUsers(): User[] {
  return db
    .prepare("SELECT id, name FROM users ORDER BY id")
    .all()
    .map((r) => ({ id: Number(r.id), name: String(r.name) }));
}
