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
