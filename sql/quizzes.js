const CHECK_QUIZ_EXISTS = `
  SELECT id, title 
  FROM lessons 
  WHERE id = ? AND content_type = 'quiz'
`;

const SUBMIT_QUIZ_SCORE = `
  INSERT INTO lesson_progress (user_id, lesson_id, quiz_score, is_completed, completed_at)
  VALUES (?, ?, ?, 1, datetime('now'))
  ON CONFLICT(user_id, lesson_id) 
  DO UPDATE SET 
    quiz_score = excluded.quiz_score,
    is_completed = 1,
    completed_at = datetime('now')
`;

const QUIZZES_TABLE = {
  CHECK_QUIZ_EXISTS,
  SUBMIT_QUIZ_SCORE,
};

module.exports = QUIZZES_TABLE;

