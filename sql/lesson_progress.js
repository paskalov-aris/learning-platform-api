const CREATE_LESSON_PROGRESS_TABLE = `
  CREATE TABLE IF NOT EXISTS lesson_progress (
    user_id INTEGER,
    lesson_id INTEGER,
    is_completed INTEGER DEFAULT 0,
    completed_at DATETIME,
    time_spent_seconds INTEGER DEFAULT 0,
    quiz_score INTEGER,
    PRIMARY KEY (user_id, lesson_id),
    FOREIGN KEY (lesson_id) REFERENCES lessons(id)
  )
`;

const SELECT_LESSON_PROGRESS_BY_USER_AND_COURSE = `
  SELECT 
    l.id,
    l.title,
    l.content_type,
    l.duration_minutes,
    m.title as module_title,
    lp.is_completed,
    lp.completed_at,
    lp.time_spent_seconds,
    lp.quiz_score
  FROM lessons l
  JOIN modules m ON l.module_id = m.id
  LEFT JOIN lesson_progress lp ON l.id = lp.lesson_id AND lp.user_id = ?
  WHERE m.course_id = ?
  ORDER BY m.order_index, l.order_index
`;

const MARK_LESSON_COMPLETE = `
  INSERT INTO lesson_progress (user_id, lesson_id, is_completed, completed_at)
  VALUES (?, ?, 1, datetime('now'))
  ON CONFLICT(user_id, lesson_id) 
  DO UPDATE SET is_completed = 1, completed_at = datetime('now')
`;

const LESSON_PROGRESS_TABLE = {
  CREATE_LESSON_PROGRESS_TABLE,
  SELECT_LESSON_PROGRESS_BY_USER_AND_COURSE,
  MARK_LESSON_COMPLETE,
};

module.exports = LESSON_PROGRESS_TABLE;

