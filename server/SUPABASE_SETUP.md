# Supabase SQL Setup

This project currently uses SQLite in [server/config/db.js](C:/Users/Admin/Downloads/chatApplication-main/chatApplication-main/server/config/db.js).
If you want to move it to Supabase, the database will be PostgreSQL.

## 1. Supabase dashboard steps

1. Create a new Supabase project.
2. Open `SQL Editor`.
3. Create a new query.
4. Copy the SQL from [server/models/supabase-postgres.sql](C:/Users/Admin/Downloads/chatApplication-main/chatApplication-main/server/models/supabase-postgres.sql).
5. Run the query.
6. Open `Connect` in the project dashboard.
7. Copy your Postgres connection string.
8. Put that value into `DATABASE_URL` in your local `server/.env`.

If `db.[project-ref].supabase.co` does not connect or shows IPv6/DNS issues, switch to `Supavisor session mode` from the same `Connect` screen and use that connection string instead.

## 2. Project steps

1. Remove direct SQLite dependency from runtime code.
2. Install Postgres driver:
   `npm install pg`
3. Replace `better-sqlite3` usage in [server/config/db.js](C:/Users/Admin/Downloads/chatApplication-main/chatApplication-main/server/config/db.js) with a Postgres pool/client.
4. Convert all `db.prepare(...).get()`, `.all()`, and `.run()` calls in controllers and sockets to `pg` queries.
5. Start the server with `DATABASE_URL` set to the Supabase connection string.

## 3. Important query conversion notes

- SQLite placeholder:
  `?`
- Postgres placeholder:
  `$1`, `$2`, `$3`

Examples:

```sql
-- SQLite style
SELECT * FROM users WHERE email = ?

-- PostgreSQL style
SELECT * FROM users WHERE email = $1
```

```sql
-- SQLite insert
INSERT INTO users (name, email, password) VALUES (?, ?, ?)

-- PostgreSQL insert with created row
INSERT INTO users (name, email, password)
VALUES ($1, $2, $3)
RETURNING *
```

## 4. Best connection type for this project

This app is a long-running Node/Express backend, so according to Supabase docs:

- Direct connection is good for persistent servers.
- If IPv6 is not available in your host, use Supavisor session mode instead.

Official docs:

- Connection guide: https://supabase.com/docs/guides/database/connecting-to-postgres
- Connection strings: https://supabase.com/docs/reference/postgres/connection-strings

## 5. Current status

The Supabase SQL file and example env are ready.
The app code is not yet migrated to Postgres. It still runs on SQLite until the backend query layer is refactored.
