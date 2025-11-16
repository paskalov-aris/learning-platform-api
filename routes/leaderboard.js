const express = require('express');
const router = express.Router();
const db = require('../database');
const LEADERBOARD_TABLE = require('../sql/leaderboard');

// GET /api/leaderboard - Get course/global leaderboard
router.get('/', (req, res) => {
  const { course_id, limit = 10 } = req.query;

  if (course_id) {
    // Course-specific leaderboard
    db.all(LEADERBOARD_TABLE.GET_COURSE_LEADERBOARD, [course_id, limit], (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({
        type: 'course',
        course_id: parseInt(course_id),
        leaderboard: rows.map((row, index) => ({
          rank: index + 1,
          user_id: row.user_id,
          completed_lessons: row.completed_lessons,
          avg_quiz_score: row.avg_quiz_score ? Math.round(row.avg_quiz_score) : null
        }))
      });
    });
  } else {
    // Global leaderboard
    db.all(LEADERBOARD_TABLE.GET_GLOBAL_LEADERBOARD, [limit], (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({
        type: 'global',
        leaderboard: rows.map((row, index) => ({
          rank: index + 1,
          user_id: row.user_id,
          completed_lessons: row.completed_lessons,
          avg_quiz_score: row.avg_quiz_score ? Math.round(row.avg_quiz_score) : null,
          enrolled_courses: row.enrolled_courses
        }))
      });
    });
  }
});

module.exports = router;

