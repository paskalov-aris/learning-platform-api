const CREATE_MODULES_TABLE = `
  CREATE TABLE IF NOT EXISTS modules (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    course_id INTEGER,
    title TEXT NOT NULL,
    order_index INTEGER NOT NULL
  )
`;

const CREATE_INDEX_COURSE_ORDER = `
  CREATE INDEX IF NOT EXISTS idx_course_order ON modules (course_id, order_index);
`;

const SELECT_MODULES_WITH_LESSONS = `
  SELECT 
    m.id, m.title, m.order_index,
    l.id as lesson_id, l.title as lesson_title, 
    l.content_type, l.content_url, l.duration_minutes, l.order_index as lesson_order
  FROM modules m
  LEFT JOIN lessons l ON l.module_id = m.id
  WHERE m.course_id = ?
  ORDER BY m.order_index, l.order_index
`;

const MODULES_TABLE = {
  CREATE_MODULES_TABLE,
  CREATE_INDEX_COURSE_ORDER,
  SELECT_MODULES_WITH_LESSONS,
};

module.exports = MODULES_TABLE;
