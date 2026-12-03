export const schema = `
CREATE TABLE tenants (
  id   INTEGER PRIMARY KEY,
  name TEXT NOT NULL
);
CREATE TABLE users (
  id        INTEGER PRIMARY KEY,
  tenant_id INTEGER NOT NULL REFERENCES tenants(id),
  name      TEXT NOT NULL
);
CREATE TABLE expenses (
  id        INTEGER PRIMARY KEY,
  tenant_id INTEGER NOT NULL REFERENCES tenants(id),
  user_id   INTEGER NOT NULL REFERENCES users(id),
  title     TEXT NOT NULL,
  amount    INTEGER NOT NULL,
  status    TEXT NOT NULL DEFAULT 'pending',
  spent_on  TEXT NOT NULL
);
CREATE TABLE comments (
  id         INTEGER PRIMARY KEY,
  expense_id INTEGER NOT NULL REFERENCES expenses(id),
  author_id  INTEGER NOT NULL REFERENCES users(id),
  body       TEXT NOT NULL
);
`;
