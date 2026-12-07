CREATE TABLE IF NOT EXISTS applications (
  id TEXT PRIMARY KEY,
  reference TEXT NOT NULL UNIQUE,
  submitted_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  discord_username TEXT NOT NULL,
  preferred_name TEXT,
  roles TEXT NOT NULL,
  introduction TEXT NOT NULL,
  skills TEXT,
  examples_url TEXT,
  availability TEXT NOT NULL,
  collaboration TEXT,
  standards_agreed INTEGER NOT NULL CHECK (standards_agreed = 1),
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending','reviewing','waitlisted','accepted','declined')),
  reviewer_notes TEXT
);

CREATE INDEX IF NOT EXISTS idx_applications_submitted_at
  ON applications(submitted_at DESC);
CREATE INDEX IF NOT EXISTS idx_applications_status
  ON applications(status);

CREATE TABLE IF NOT EXISTS submission_limits (
  ip_hash TEXT NOT NULL,
  day TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (ip_hash, day)
);


CREATE TABLE IF NOT EXISTS admin_audit (
  id TEXT PRIMARY KEY,
  application_reference TEXT NOT NULL,
  action TEXT NOT NULL,
  from_status TEXT,
  to_status TEXT,
  actor_label TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_admin_audit_created_at ON admin_audit(created_at DESC);


-- Restricted research directory. Never publish this table via static files.
CREATE TABLE IF NOT EXISTS research_records (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  observed_at TEXT,
  status TEXT NOT NULL CHECK (status IN ('observed','corroborated','unverified','interpretation')),
  confidence TEXT NOT NULL CHECK (confidence IN ('high','medium','low','not-rated')),
  summary TEXT NOT NULL,
  evidence_ref TEXT,
  notes TEXT,
  created_by TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_research_records_updated ON research_records(updated_at DESC);
