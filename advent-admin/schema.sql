CREATE TABLE IF NOT EXISTS advent_entries (
 day INTEGER NOT NULL CHECK(day BETWEEN 1 AND 24),
 published INTEGER NOT NULL CHECK(published IN (0,1)),
 address TEXT NOT NULL,
 part TEXT NOT NULL,
 alt TEXT NOT NULL,
 photos TEXT NOT NULL CHECK(json_valid(photos)),
 photo_count INTEGER NOT NULL CHECK(photo_count BETWEEN 0 AND 4),
 rev TEXT NOT NULL,
 PRIMARY KEY(day,published)
);
CREATE INDEX IF NOT EXISTS advent_public ON advent_entries(published,day);

CREATE TABLE IF NOT EXISTS map_feedback (
 id TEXT PRIMARY KEY, created INTEGER NOT NULL, lat REAL NOT NULL, lon REAL NOT NULL,
 era TEXT NOT NULL CHECK(era IN ('now','future')), source TEXT NOT NULL CHECK(source IN ('center','selected')),
 message TEXT NOT NULL CHECK(length(message) BETWEEN 10 AND 700), fingerprint TEXT NOT NULL,
 resolved INTEGER NOT NULL DEFAULT 0 CHECK(resolved IN (0,1))
);
CREATE INDEX IF NOT EXISTS map_feedback_created ON map_feedback(created);
CREATE INDEX IF NOT EXISTS map_feedback_fingerprint ON map_feedback(fingerprint,created);

CREATE TABLE IF NOT EXISTS feedback_badge_sessions (id TEXT PRIMARY KEY, session_nonce TEXT NOT NULL, expires INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS feedback_badge_session ON feedback_badge_sessions(session_nonce);
CREATE INDEX IF NOT EXISTS feedback_badge_expiry ON feedback_badge_sessions(expires);
