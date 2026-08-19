import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Tracker({ userId }) {
  const [habits, setHabits] = useState([]);
  const [today] = useState(new Date().toISOString().split('T')[0]); // e.g. "2026-08-19"

  useEffect(() => {
    const fetchHabits = async () => {
      const res = await axios.get(`https://habit-tracker-backend-rjxc.onrender.com/api/habits/user/${userId}`);
      setHabits(res.data);
    };
    fetchHabits();
  }, [userId]);

  const markDone = async (habitId) => {
  try {
    await axios.post('https://habit-tracker-backend-rjxc.onrender.com/api/logs', {
      habitId: habitId,
      date: today,
      status: true
    });
    alert('Marked done for today!');
  } catch (err) {
    if (err.response && err.response.status === 400) {
      alert(err.response.data.error);
    } else {
      console.error(err);
      alert('Something went wrong.');
    }
  }
};

  return (
    <div style={{ padding: '20px' }}>
      <h1>Today's Tracker</h1>
      <p>Date: {today}</p>

      {habits.map((habit) => (
        <div key={habit._id} style={{ marginBottom: '10px' }}>
          <span>{habit.name}</span>
          <button className="mark-btn" onClick={() => markDone(habit._id)} style={{ marginLeft: '10px' }}>
            Mark Done
          </button>
        </div>
      ))}

      <br />
      <button onClick={() => window.location.hash = 'results'}>
        View My Results
      </button>
    </div>
  );
}

export default Tracker;