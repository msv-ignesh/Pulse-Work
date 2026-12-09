# Supabase Postgres setup

1. Create a Supabase project and open **SQL Editor**.
2. Run `db/schema.sql` to create the `users` and `tasks` tables and indexes.
3. Copy the project's Postgres connection string into `DATABASE_URL`. Use the Supabase pooler connection string for hosted deployments where direct IPv6 database access is unavailable. Keep this value only in the backend environment; it grants database access.
4. Set `DATABASE_SSL=true`, `JWT_SECRET`, `FRONTEND_ORIGIN`, and the deployment's `PORT` in the backend environment.
5. When frontend and backend use different sites, set `COOKIE_SECURE=true` and `COOKIE_SAME_SITE=none`; browsers require `Secure` for cross-site cookies. For same-site deployments, `lax` is suitable.

The app continues to authenticate users with its existing bcrypt hashes, Express JWTs, and HTTP-only cookies. Supabase Auth is not used. Database calls run from Express using `pg`, so the Supabase service role key and Postgres password must never be placed in `VITE_*` frontend variables.

If migrating existing MongoDB data, import users first with new UUIDs, then tasks with `assigned_by` and `assigned_to` mapped to those UUIDs. Preserve existing bcrypt password hashes if users should keep their passwords. Ensure the imported first admin is marked `is_super_admin = true` and that no other row is.
