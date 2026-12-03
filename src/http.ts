export function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

export function notFound(): Response {
  return json({ error: "not found" }, 404);
}

export function badRequest(message: string): Response {
  return json({ error: message }, 400);
}

export function conflict(message: string): Response {
  return json({ error: message }, 409);
}
