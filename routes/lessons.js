const express = require('express');
const router = express.Router();
const db = require('../database');
const LESSONS_TABLE = require('../sql/lessons');
const LESSON_PROGRESS_TABLE = require('../sql/lesson_progress');

// GET /api/lessons/:id - Get lesson content
router.get('/:id', (req, res) => {
  const { id } = req.params;

  db.get(LESSONS_TABLE.SELECT_LESSON_BY_ID, [id], (err, lesson) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (!lesson) {
      return res.status(404).json({ error: 'Lesson not found' });
    }

    res.json(lesson);
  });
});

// POST /api/lessons/:id/complete - Mark lesson complete
router.post('/:id/complete', (req, res) => {
  const { id } = req.params;
  const { user_id } = req.body;

  if (!user_id) {
    return res.status(400).json({ 
      error: 'Missing required field: user_id' 
    });
  }

  // Check if lesson exists
  db.get(LESSONS_TABLE.CHECK_LESSON_EXISTS, [id], (err, lesson) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (!lesson) {
      return res.status(404).json({ error: 'Lesson not found' });
    }

    // Insert or update lesson progress
    db.run(LESSON_PROGRESS_TABLE.MARK_LESSON_COMPLETE, [user_id, id], function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({
        message: 'Lesson marked as complete',
        lesson_id: parseInt(id),
        user_id,
        completed_at: new Date().toISOString()
      });
    });
  });
});

module.exports = router;

