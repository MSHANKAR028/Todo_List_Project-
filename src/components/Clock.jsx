// Clock.jsx (MODIFIED for Light Theme)

import React, { useState, useEffect } from 'react';

const Clock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timerId);
  }, []); 

  const timeString = time.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
  
  const dateString = time.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
  });

  return (
    <div className="clock-container">
      <h2 style={{ fontSize: '3em', margin: '10px 0', color: '#333333' }}>
        {timeString}
      </h2>
      <p style={{ fontSize: '1.2em', color: '#666666' }}>
        {dateString}
      </p>
    </div>
  );
};

export default Clock;