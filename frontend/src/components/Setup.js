import React, { useState } from 'react';
import axios from 'axios';

function Setup({ onComplete }) {
  const [name, setName] = useState('');
  const [habits, setHabits] = useState(['', '', '', '', '']);

  const handleHabitChange = (index, value) => {
    const updated = [...habits];
    updated[index] = value;
    setHabits(updated);
  };

  const handleSubmit = async () => {
    try {
      const userRes = await axios.post('https://habit-tracker-backend-rjxc.onrender.com/api/users', { name });
      const userId = userRes.data._id;

      for (let habit of habits) {
        if (habit.trim() !== '') {
          await axios.post('https://habit-tracker-backend-rjxc.onrender.com/api/habits', {
            name: habit,
            userId: userId
          });
        }
      }

      onComplete(userId); // send userId back to App.js
    } catch (err) {
      console.error(err);
      alert('Something went wrong. Check console.');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Habit Tracker Setup</h1>

      <div>
        <label>Your Name: </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <h3>Enter 5 Habits:</h3>
      {habits.map((habit, index) => (
        <div key={index}>
          <input
            type="text"
            placeholder={`Habit ${index + 1}`}
            value={habit}
            onChange={(e) => handleHabitChange(index, e.target.value)}
          />
        </div>
      ))}

      <br />
      <button onClick={handleSubmit}>Start Tracking</button>
    </div>
  );
}

export default Setup;