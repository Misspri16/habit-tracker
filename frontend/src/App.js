import React, { useState, useEffect } from 'react';
import './App.css';
import Setup from './components/Setup';
import Tracker from './components/Tracker';
import Results from './components/Results';

function App() {
  const [userId, setUserId] = useState(null);
  const [page, setPage] = useState('setup');

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#results') {
        setPage('results');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div>
      <div className="logo-container">
        <div className="logo-text">🔥 21 Hard Tracker</div>
      </div>

      {!userId ? (
        <Setup onComplete={(id) => { setUserId(id); setPage('tracker'); }} />
      ) : page === 'results' ? (
        <Results userId={userId} />
      ) : (
        <Tracker userId={userId} />
      )}
    </div>
  );
}

export default App;