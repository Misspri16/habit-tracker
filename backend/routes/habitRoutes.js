const express = require('express');
const router = express.Router();
const Habit = require('../models/Habit');

// Create a new habit
router.post('/', async (req, res) => {
  try {
    const habit = new Habit({ name: req.body.name, userId: req.body.userId });
    await habit.save();
    res.status(201).json(habit);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all habits for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const habits = await Habit.find({ userId: req.params.userId });
    res.json(habits);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;