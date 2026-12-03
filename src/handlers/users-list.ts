import { json } from "../http.ts";
import * as users from "../repository/users.ts";

export function listUsers(): Response {
  return json(users.listUsers());
}
