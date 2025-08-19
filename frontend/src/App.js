// frontend/src/App.js
import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [stages, setStages] = useState([]);

  useEffect(() => {
    // Fetch data from the backend API
    fetch('/api/stages')
      .then(response => response.json())
      .then(data => setStages(data))
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>My Interview Tracker</h1>
        <div className="stage-container">
          {stages.map(item => (
            <div key={item.id} className="stage-card">
              <h2>{item.stage}</h2>
              <p>Status: {item.status}</p>
            </div>
          ))}
        </div>
      </header>
    </div>
  );
}

export default App;