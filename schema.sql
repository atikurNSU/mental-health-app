-- Tables for Mental Health App. server.js runs this file when it starts.
CREATE TABLE IF NOT EXISTS moods (
  day  TEXT PRIMARY KEY,                  -- one mood a day
  mood INTEGER NOT NULL CHECK (mood BETWEEN 0 AND 4)   -- 0 low, 4 great
);
CREATE TABLE IF NOT EXISTS mood_tags (
  day TEXT NOT NULL REFERENCES moods(day) ON DELETE CASCADE,
  tag TEXT NOT NULL,
  PRIMARY KEY (day, tag)
);
CREATE TABLE IF NOT EXISTS journal (
  id   TEXT PRIMARY KEY,
  day  TEXT NOT NULL,
  time TEXT NOT NULL,
  text TEXT NOT NULL CHECK (text <> '')
);
