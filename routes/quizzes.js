const express = require('express');
const router = express.Router();
const db = require('../database');
const QUIZZES_TABLE = require('../sql/quizzes');

// POST /api/quizzes/:id/submit - Submit quiz answers
router.post('/:id/submit', (req, res) => {
  const { id } = req.params;
  const { user_id, score } = req.body;

  // Validate required fields
  if (!user_id || score === undefined) {
    return res.status(400).json({ 
      error: 'Missing required fields: user_id and score are required' 
    });
  }

  // Validate score range (0-100)
  if (score < 0 || score > 100) {
    return res.status(400).json({ 
      error: 'Score must be between 0 and 100' 
    });
  }

  // Check if quiz exists
  db.get(QUIZZES_TABLE.CHECK_QUIZ_EXISTS, [id], (err, quiz) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (!quiz) {
      return res.status(404).json({ error: 'Quiz not found' });
    }

    // Submit quiz score
    db.run(QUIZZES_TABLE.SUBMIT_QUIZ_SCORE, [user_id, id, score], function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({
        message: 'Quiz submitted successfully',
        quiz_id: parseInt(id),
        user_id,
        score,
        completed_at: new Date().toISOString()
      });
    });
  });
});

module.exports = router;

