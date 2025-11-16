const CREATE_ENROLLMENTS_TABLE = `
  CREATE TABLE IF NOT EXISTS enrollments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    course_id INTEGER,
    enrolled_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    completed_at DATETIME,
    progress_percent INTEGER DEFAULT 0,
    last_accessed_at DATETIME,
    FOREIGN KEY (course_id) REFERENCES courses(id),
    UNIQUE (user_id, course_id)
  )
`;

const CREATE_INDEX_USER_ACTIVE = `
  CREATE INDEX IF NOT EXISTS idx_user_active ON enrollments (user_id, last_accessed_at DESC);
`;

const CHECK_USER_ENROLLMENT = `
  SELECT * FROM enrollments WHERE user_id = ? AND course_id = ?;
`;

const INSERT_ENROLLMENT = `
  INSERT INTO enrollments (user_id, course_id, last_accessed_at)
  VALUES (?, ?, CURRENT_TIMESTAMP);
`;

const ENROLLMENTS_TABLE = {
  CREATE_ENROLLMENTS_TABLE,
  CREATE_INDEX_USER_ACTIVE,
  CHECK_USER_ENROLLMENT,
  INSERT_ENROLLMENT,
};

module.exports = ENROLLMENTS_TABLE;

