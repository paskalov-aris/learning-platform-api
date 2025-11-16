const express = require('express');

const router = express.Router();

const db = require('../database');

const ENROLLMENTS_TABLE = require('../sql/enrollments');
const COURSES_TABLE = require('../sql/courses');

// POST /api/enrollments - Enroll in course
router.post('/', (req, res) => {
  const { user_id, course_id } = req.body;

  // Validate required fields
  if (!user_id || !course_id) {
    return res.status(400).json({ 
      error: 'Missing required fields: user_id and course_id are required' 
    });
  }

  // Check if course exists
  db.get(COURSES_TABLE.SELECT_COURSE_BY_ID, [course_id], (err, course) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    // Check if user is already enrolled
    db.get(
      ENROLLMENTS_TABLE.CHECK_USER_ENROLLMENT,
      [user_id, course_id],
      (err, existingEnrollment) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }

        if (existingEnrollment) {
          return res.status(409).json({ 
            error: 'User is already enrolled in this course' 
          });
        }

        // Create enrollment
        db.run(
          ENROLLMENTS_TABLE.INSERT_ENROLLMENT,
          [user_id, course_id],
          function(err) {
            if (err) {
              return res.status(500).json({ error: err.message });
            }

            // Update course enrollment count
            db.run(
              COURSES_TABLE.UPDATE_ENROLLMENT_COUNT,
              [course_id],
              (err) => {
                if (err) {
                  console.error('Failed to update enrollment count:', err);
                }
              }
            );

            res.status(201).json({
              message: 'Successfully enrolled in course',
              enrollment: {
                id: this.lastID,
                user_id,
                course_id,
                enrolled_at: new Date().toISOString()
              }
            });
          }
        );
      }
    );
  });
});

module.exports = router;
