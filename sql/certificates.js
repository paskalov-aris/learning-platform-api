const GET_CERTIFICATE_DATA = `
  SELECT 
    c.id as course_id,
    c.title as course_title,
    c.instructor_id,
    e.user_id,
    e.enrolled_at,
    COUNT(l.id) as total_lessons,
    SUM(CASE WHEN lp.is_completed = 1 THEN 1 ELSE 0 END) as completed_lessons
  FROM enrollments e
  JOIN courses c ON e.course_id = c.id
  JOIN modules m ON m.course_id = c.id
  JOIN lessons l ON l.module_id = m.id
  LEFT JOIN lesson_progress lp ON lp.lesson_id = l.id AND lp.user_id = e.user_id
  WHERE e.id = ?
  GROUP BY c.id, e.user_id
`;

const CERTIFICATES_TABLE = {
  GET_CERTIFICATE_DATA,
};

module.exports = CERTIFICATES_TABLE;

