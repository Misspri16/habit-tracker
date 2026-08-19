const express = require('express');
const router = express.Router();
const Log = require('../models/Log');

// Mark a habit done/missed for a date
router.post('/', async (req, res) => {
  try {
    const { habitId, date, status } = req.body;

    // Check if a log already exists for this habit + date
    const existing = await Log.findOne({ habitId, date });
    if (existing) {
      return res.status(400).json({ error: 'Already marked done for today' });
    }

    const log = new Log({ habitId, date, status });
    await log.save();
    res.status(201).json(log);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all logs for a habit (this is what builds the 21-day graph)
router.get('/habit/:habitId', async (req, res) => {
  try {
    const logs = await Log.find({ habitId: req.params.habitId });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;