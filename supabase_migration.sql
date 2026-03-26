-- AI Governance Dashboard — Supabase migration
-- Run this in the Supabase SQL editor for your project.

CREATE TABLE clients (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  industry      TEXT,
  contact_name  TEXT,
  contact_email TEXT,
  created_at    TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE assessments (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id   UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  dimension   SMALLINT NOT NULL CHECK (dimension BETWEEN 1 AND 4),
  question_id TEXT NOT NULL,
  score       SMALLINT CHECK (score BETWEEN 1 AND 5),
  notes       TEXT,
  updated_at  TIMESTAMPTZ DEFAULT now(),
  UNIQUE (client_id, dimension, question_id)
);

CREATE TABLE actions (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id   UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  dimension   SMALLINT NOT NULL,
  question_id TEXT NOT NULL,
  title       TEXT NOT NULL,
  description TEXT,
  status      TEXT NOT NULL DEFAULT 'todo' CHECK (status IN ('todo','in-progress','done')),
  is_custom   BOOLEAN NOT NULL DEFAULT false,
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now()
);

-- Row-level security
ALTER TABLE clients     ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE actions     ENABLE ROW LEVEL SECURITY;

CREATE POLICY "auth_all_clients"
  ON clients FOR ALL TO authenticated
  USING (true) WITH CHECK (true);

CREATE POLICY "auth_all_assessments"
  ON assessments FOR ALL TO authenticated
  USING (true) WITH CHECK (true);

CREATE POLICY "auth_all_actions"
  ON actions FOR ALL TO authenticated
  USING (true) WITH CHECK (true);
