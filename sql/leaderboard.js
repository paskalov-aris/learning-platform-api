const GET_GLOBAL_LEADERBOARD = `
  SELECT 
    lp.user_id,
    COUNT(DISTINCT lp.lesson_id) as completed_lessons,
    AVG(lp.quiz_score) as avg_quiz_score,
    COUNT(DISTINCT e.course_id) as enrolled_courses
  FROM lesson_progress lp
  JOIN lessons l ON l.id = lp.lesson_id
  JOIN enrollments e ON e.user_id = lp.user_id
  WHERE lp.is_completed = 1
  GROUP BY lp.user_id
  ORDER BY completed_lessons DESC, avg_quiz_score DESC
  LIMIT ?
`;

const GET_COURSE_LEADERBOARD = `
  SELECT 
    lp.user_id,
    COUNT(lp.lesson_id) as completed_lessons,
    AVG(lp.quiz_score) as avg_quiz_score
  FROM lesson_progress lp
  JOIN lessons l ON l.id = lp.lesson_id
  JOIN modules m ON m.id = l.module_id
  WHERE m.course_id = ? AND lp.is_completed = 1
  GROUP BY lp.user_id
  ORDER BY completed_lessons DESC, avg_quiz_score DESC
  LIMIT ?
`;

const LEADERBOARD_TABLE = {
  GET_GLOBAL_LEADERBOARD,
  GET_COURSE_LEADERBOARD,
};

module.exports = LEADERBOARD_TABLE;

