const express = require('express');
const router = express.Router();
const db = require('../database');
const RECOMMENDATIONS_TABLE = require('../sql/recommendations');

// GET /api/recommendations - Get personalized course recommendations
router.get('/', (req, res) => {
  const { user_id, limit = 5 } = req.query;

  if (!user_id) {
    return res.status(400).json({ 
      error: 'Missing required parameter: user_id' 
    });
  }

  db.all(RECOMMENDATIONS_TABLE.GET_RECOMMENDATIONS, [user_id, limit], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      user_id: parseInt(user_id),
      recommendations: rows
    });
  });
});

module.exports = router;

