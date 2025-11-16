const express = require('express');

const router = express.Router();

const db = require('../database');

const COURSES_TABLE = require('../sql/courses');
const MODULES_TABLE = require('../sql/modules');
const ENROLLMENTS_TABLE = require('../sql/enrollments');
const LESSON_PROGRESS_TABLE = require('../sql/lesson_progress');

const { groupLessonsByModules } = require('../utils/groupLessons');

// GET /courses - Browse courses with filters
router.get('/', (req, res) => {
  const { difficulty, min_price, max_price } = req.query;
  
  let sql = COURSES_TABLE.SELECT_COURSES_WITH_FILTERS;
  const params = [];

  if (difficulty) {
    sql += ' AND difficulty_level = ?';
    params.push(difficulty);
  }

  if (min_price) {
    sql += ' AND price >= ?';
    params.push(parseFloat(min_price));
  }

  if (max_price) {
    sql += ' AND price <= ?';
    params.push(parseFloat(max_price));
  }

  db.all(sql, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json({ courses: rows, total: rows.length });
    }
  });
});

// GET /courses/:id - Get course details with modules
router.get('/:id', function(req, res) {
  const courseId = req.params.id;

  db.get(COURSES_TABLE.SELECT_COURSE_BY_ID, [courseId], (err, course) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    // Get modules with lessons
    db.all(MODULES_TABLE.SELECT_MODULES_WITH_LESSONS, [courseId], (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      const modulesWithLessons = groupLessonsByModules(rows);

      course.modules = Object.values(modulesWithLessons);
      res.json(course);
    });
  });
});

// GET /courses/:id/progress - Get user's progress
router.get('/:id/progress', function(req, res) {
  const courseId = req.params.id;
  const userId = req.query.user_id || 1;

  // Check if user is enrolled in the course
  db.get(
    ENROLLMENTS_TABLE.CHECK_USER_ENROLLMENT,
    [userId, courseId],
    (err, enrollment) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (!enrollment) {
        return res.status(404).json({ error: 'User not enrolled in this course' });
      }

      const progressSql = LESSON_PROGRESS_TABLE.SELECT_LESSON_PROGRESS_BY_USER_AND_COURSE;

      db.all(progressSql, [userId, courseId], (err, lessons) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }

        // Calculate statistics
        const totalLessons = lessons.length;
        const completedLessons = lessons.filter(l => l.is_completed).length;
        const totalTimeSpent = lessons.reduce((sum, l) => sum + (l.time_spent_seconds || 0), 0);

        res.json({
          enrollment: {
            enrolled_at: enrollment.enrolled_at,
            completed_at: enrollment.completed_at,
            progress_percent: enrollment.progress_percent,
            last_accessed_at: enrollment.last_accessed_at
          },
          statistics: {
            total_lessons: totalLessons,
            completed_lessons: completedLessons,
            completion_rate: totalLessons > 0 ? (completedLessons / totalLessons * 100).toFixed(1) : 0,
            total_time_spent_minutes: Math.round(totalTimeSpent / 60)
          },
          lessons: lessons.map(l => ({
            id: l.id,
            title: l.title,
            module_title: l.module_title,
            content_type: l.content_type,
            duration_minutes: l.duration_minutes,
            is_completed: l.is_completed ? true : false,
            completed_at: l.completed_at,
            time_spent_seconds: l.time_spent_seconds || 0,
            quiz_score: l.quiz_score
          }))
        });
      });
    }
  );
});

module.exports = router;
