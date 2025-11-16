const CREATE_LESSONS_TABLE = `
  CREATE TABLE IF NOT EXISTS lessons (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    module_id INTEGER,
    title TEXT NOT NULL,
    content_type TEXT CHECK(content_type IN ('video', 'text', 'quiz')),
    content_url TEXT,
    duration_minutes INTEGER,
    order_index INTEGER NOT NULL,
    FOREIGN KEY (module_id) REFERENCES modules(id)
  )
`;

const CREATE_INDEX_MODULE_ORDER = `
  CREATE INDEX IF NOT EXISTS idx_module_order ON lessons (module_id, order_index);
`;

const SELECT_LESSON_PROGRESS_BY_USER_AND_COURSE = `
  SELECT 
    l.id, l.title, l.content_type, l.duration_minutes,
    lp.is_completed, lp.completed_at, lp.time_spent_seconds, lp.quiz_score,
    m.title as module_title, m.order_index as module_order
    FROM lessons l
    JOIN modules m ON l.module_id = m.id
    LEFT JOIN lesson_progress lp ON lp.lesson_id = l.id AND lp.user_id = ?
    WHERE m.course_id = ?
    ORDER BY m.order_index, l.order_index
`;

const SELECT_LESSON_BY_ID = `
  SELECT 
    l.id,
    l.title,
    l.content_type,
    l.content_url,
    l.duration_minutes,
    l.order_index,
    m.title as module_title,
    m.course_id
  FROM lessons l
  JOIN modules m ON l.module_id = m.id
  WHERE l.id = ?
`;

const CHECK_LESSON_EXISTS = `
  SELECT id FROM lessons WHERE id = ?
`;

const LESSONS_TABLE = {
  CREATE_LESSONS_TABLE,
  CREATE_INDEX_MODULE_ORDER,
  SELECT_LESSON_PROGRESS_BY_USER_AND_COURSE,
  SELECT_LESSON_BY_ID,
  CHECK_LESSON_EXISTS,
};

module.exports = LESSONS_TABLE;
