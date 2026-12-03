import { DatabaseSync } from "node:sqlite";
import { schema } from "./schema.ts";

export const db = new DatabaseSync(":memory:");

export function resetDb(): void {
  db.exec(`
    DROP TABLE IF EXISTS comments;
    DROP TABLE IF EXISTS expenses;
    DROP TABLE IF EXISTS users;
    DROP TABLE IF EXISTS tenants;
  `);
  db.exec(schema);
}
