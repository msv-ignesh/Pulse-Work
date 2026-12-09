-- Run this in the Supabase SQL Editor before starting the backend.
-- Database access stays behind Express; never expose DATABASE_URL in the frontend.

CREATE TABLE IF NOT EXISTS public.users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE CHECK (email = lower(trim(email))),
  name text NOT NULL CHECK (length(trim(name)) > 0),
  password text NOT NULL,
  status boolean NOT NULL DEFAULT true,
  role text NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  approval_status text NOT NULL DEFAULT 'approved' CHECK (approval_status IN ('pending', 'approved', 'rejected')),
  is_super_admin boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT users_super_admin_role_check CHECK (NOT is_super_admin OR role = 'admin')
);

CREATE UNIQUE INDEX IF NOT EXISTS users_one_super_admin_idx
  ON public.users (is_super_admin) WHERE is_super_admin;

CREATE TABLE IF NOT EXISTS public.tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  priority text NOT NULL CHECK (priority IN ('low', 'medium', 'high')),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in-progress', 'completed')),
  assigned_by uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  assigned_to uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS tasks_assigned_by_created_idx ON public.tasks (assigned_by, created_at DESC);
CREATE INDEX IF NOT EXISTS tasks_assigned_to_created_idx ON public.tasks (assigned_to, created_at DESC);

-- Tables are only accessed through the Express backend using its server-side DB connection.
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
