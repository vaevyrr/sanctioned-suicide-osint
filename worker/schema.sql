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
