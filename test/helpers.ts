import { handle } from "../src/app.ts";
import { resetDb } from "../src/db/client.ts";
import { seed } from "../src/db/seed.ts";

export function freshDb(): void {
  resetDb();
  seed();
}

export async function call(
  method: string,
  path: string,
  body?: unknown,
): Promise<{ status: number; body: any }> {
  const response = await handle(
    new Request(`http://test.local${path}`, {
      method,
      headers: body === undefined ? {} : { "content-type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    }),
  );
  return { status: response.status, body: await response.json() };
}
