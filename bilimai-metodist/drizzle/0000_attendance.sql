CREATE TABLE qr_sessions (id TEXT PRIMARY KEY, owner TEXT NOT NULL, title TEXT NOT NULL, day TEXT NOT NULL, clock TEXT NOT NULL, active INTEGER NOT NULL DEFAULT 1);
--> statement-breakpoint
CREATE TABLE qr_people (session TEXT NOT NULL REFERENCES qr_sessions(id), person_key TEXT NOT NULL, person TEXT NOT NULL, org TEXT NOT NULL, job TEXT NOT NULL, added INTEGER NOT NULL, source TEXT NOT NULL, PRIMARY KEY(session,person_key));
