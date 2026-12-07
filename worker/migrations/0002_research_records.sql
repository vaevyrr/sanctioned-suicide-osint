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
