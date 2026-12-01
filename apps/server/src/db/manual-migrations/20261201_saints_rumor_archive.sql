-- Pyhimykset-kuulopuhearkisto (saints + saint_notes)

CREATE TABLE IF NOT EXISTS saints (
  id SERIAL PRIMARY KEY,
  roll_code TEXT NOT NULL UNIQUE,
  name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS saint_notes (
  id SERIAL PRIMARY KEY,
  saint_roll_code TEXT NOT NULL REFERENCES saints(roll_code) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  character_id INTEGER REFERENCES characters(id) ON DELETE SET NULL,
  author_signature TEXT NOT NULL,
  episode_id INTEGER REFERENCES episodes(id) ON DELETE SET NULL,
  title TEXT,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS saint_notes_roll_created_idx
  ON saint_notes (saint_roll_code, created_at);

-- Kanoniset paikat 1–12 (paikka 12 alustetaan piilotetulla nimellä "Testi")
INSERT INTO saints (roll_code, name) VALUES
  ('1', NULL),
  ('2', 'Harmonia'),
  ('3', 'Similis'),
  ('4', 'Quies'),
  ('5', 'Kustodi'),
  ('6', NULL),
  ('7', 'Lamenta'),
  ('8', 'Aksios'),
  ('9', 'Kronos'),
  ('10', NULL),
  ('11', 'Logos'),
  ('12', 'Testi')
ON CONFLICT (roll_code) DO NOTHING;
