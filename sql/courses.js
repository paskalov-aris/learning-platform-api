const CREATE_COURSES_TABLE = `
  CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    instructor_id INTEGER,
    price REAL,
    duration_hours INTEGER,
    difficulty_level TEXT CHECK(difficulty_level IN ('beginner', 'intermediate', 'advanced')),
    rating_avg REAL DEFAULT 0,
    enrollment_count INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`;

const CREATE_INDEX_RATING = `
  CREATE INDEX IF NOT EXISTS idx_rating ON courses (rating_avg DESC);
`;

const CREATE_INDEX_POPULAR = `
  CREATE INDEX IF NOT EXISTS idx_popular ON courses (enrollment_count DESC);
`;

const SELECT_COURSES_WITH_FILTERS = `
  SELECT * FROM courses WHERE 1=1
`;

const SELECT_COURSE_BY_ID = `
  SELECT * FROM courses WHERE id = ?;
`;

const UPDATE_ENROLLMENT_COUNT = `
  UPDATE courses SET enrollment_count = enrollment_count + 1 WHERE id = ?
`;

const COURSES_TABLE = {
  CREATE_COURSES_TABLE,
  CREATE_INDEX_RATING,
  CREATE_INDEX_POPULAR,
  SELECT_COURSES_WITH_FILTERS,
  SELECT_COURSE_BY_ID,
  UPDATE_ENROLLMENT_COUNT,
};

module.exports = COURSES_TABLE;
