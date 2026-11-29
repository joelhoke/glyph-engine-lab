CREATE TABLE IF NOT EXISTS pettyshetty_scores (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  run_key TEXT NOT NULL UNIQUE,
  initials TEXT NOT NULL,
  streak INTEGER NOT NULL,
  time_ms INTEGER NOT NULL
);
-- statement-breakpoint
CREATE INDEX IF NOT EXISTS pettyshetty_scores_rank
  ON pettyshetty_scores (streak DESC, time_ms ASC, id ASC);
-- statement-breakpoint
-- Initial public leaderboard, in its original submission order.
-- Only SHA-256 hashes of the private retry identifiers travel with the scores.
INSERT INTO pettyshetty_scores (id, run_key, initials, streak, time_ms) VALUES
  (1, '9a2162da17c68987e95bf90b3db4d89ce9409c3afcf20db56f0fcbae9a011ffd', 'YUH', 8, 12810),
  (2, '3617677083ab92730c01a18a100cba027f36cad074b6adf55692b2c45406cc66', 'YUH', 13, 18350)
ON CONFLICT(run_key) DO NOTHING;
