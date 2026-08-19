import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

function Results({ userId }) {
  const [habits, setHabits] = useState([]);
  const [logsByHabit, setLogsByHabit] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      const habitsRes = await axios.get(`https://habit-tracker-backend-rjxc.onrender.com/api/habits/user/${userId}`);
      setHabits(habitsRes.data);

      const logsData = {};
      for (let habit of habitsRes.data) {
        const logsRes = await axios.get(`https://habit-tracker-backend-rjxc.onrender.com/api/logs/habit/${habit._id}`);
        logsData[habit._id] = logsRes.data;
      }
      setLogsByHabit(logsData);
    };
    fetchData();
  }, [userId]);

  // Build chart data: Day 1 to Day 21, with 1 = done, 0 = missed
  const buildChartData = (habit) => {
    const logs = logsByHabit[habit._id] || [];
    const startDate = new Date(habit.startDate);
    const chartData = [];

    for (let i = 0; i < 21; i++) {
      const day = new Date(startDate);
      day.setDate(day.getDate() + i);
      const dateStr = day.toISOString().split('T')[0];

      const log = logs.find((l) => l.date === dateStr);
      chartData.push({
        day: `Day ${i + 1}`,
        completed: log && log.status ? 1 : 0
      });
    }
    return chartData;
  };

  const getMotivation = (habit) => {
    const logs = logsByHabit[habit._id] || [];
    const completedCount = logs.filter((l) => l.status).length;
    const percent = Math.round((completedCount / 21) * 100);

    if (percent >= 80) {
      return `Amazing! You completed "${habit.name}" ${percent}% of the time. This habit is becoming part of who you are — keep going!`;
    } else if (percent >= 50) {
      return `Good progress on "${habit.name}" — ${percent}% consistency. Push a little harder and this will stick for good.`;
    } else {
      return `You completed "${habit.name}" only ${percent}% of the time. It's not too late — restart with smaller, easier steps.`;
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Your 21-Day Results</h1>

      {habits.map((habit) => (
        <div key={habit._id} style={{ marginBottom: '40px' }}>
          <h2>{habit.name}</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={buildChartData(habit)}>
              <XAxis dataKey="day" hide />
              <YAxis domain={[0, 1]} hide />
              <Tooltip />
              <Bar dataKey="completed" fill="#4CAF50" />
            </BarChart>
          </ResponsiveContainer>
          <p>{getMotivation(habit)}</p>
        </div>
      ))}
    </div>
  );
}

export default Results;