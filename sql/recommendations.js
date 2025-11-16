const GET_RECOMMENDATIONS = `
  SELECT DISTINCT
    c.id,
    c.title,
    c.description,
    c.instructor_id,
    c.difficulty_level,
    c.rating_avg,
    c.enrollment_count
  FROM courses c
  WHERE c.id NOT IN (
    SELECT course_id FROM enrollments WHERE user_id = ?
  )
  ORDER BY c.rating_avg DESC, c.enrollment_count DESC
  LIMIT ?
`;

const RECOMMENDATIONS_TABLE = {
  GET_RECOMMENDATIONS,
};

module.exports = RECOMMENDATIONS_TABLE;

