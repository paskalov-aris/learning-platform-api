const express = require('express');
const router = express.Router();
const db = require('../database');
const CERTIFICATES_TABLE = require('../sql/certificates');

// GET /api/certificates/:id - Generate completion certificate
router.get('/:id', (req, res) => {
  const { id } = req.params;

  db.get(CERTIFICATES_TABLE.GET_CERTIFICATE_DATA, [id], (err, data) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (!data) {
      return res.status(404).json({ error: 'Enrollment not found' });
    }

    res.json({
      certificate_id: id,
      user_id: data.user_id,
      course_title: data.course_title,
      instructor_id: data.instructor_id,
      completion_date: new Date().toISOString(),
      enrolled_at: data.enrolled_at,
      total_lessons: data.total_lessons
    });
  });
});

module.exports = router;

