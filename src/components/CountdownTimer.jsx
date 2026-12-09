import React, { useState, useEffect } from 'react';

// Nikah ceremony: Friday, 25th December 2026 at 6:00 PM IST (+05:30)
const NIKAH_TARGET_MS = new Date('2026-12-25T18:00:00+05:30').getTime();

function getTimeRemaining() {
  const diff = NIKAH_TARGET_MS - Date.now();
  if (diff <= 0) {
    return {
      completed: true,
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
    };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    completed: false,
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

export default function CountdownTimer() {
  const [time, setTime] = useState(() => getTimeRemaining());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeRemaining());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="countdown-widget" aria-label="Wedding Countdown Timer">
      <p className="widget-eyebrow">Counting Down To The Blessed Day</p>
      <h3 className="widget-title">25 December 2026 • 6:00 PM</h3>

      {time.completed ? (
        <p className="countdown-celebrating">
          Mubarak! The blessed Nikah day has arrived.
        </p>
      ) : (
        <div className="countdown-grid">
          <div className="countdown-unit">
            <span className="countdown-value" data-testid="cd-days">
              {time.days}
            </span>
            <span className="countdown-label">Days</span>
          </div>
          <span className="countdown-sep" aria-hidden="true">
            :
          </span>
          <div className="countdown-unit">
            <span className="countdown-value" data-testid="cd-hours">
              {time.hours}
            </span>
            <span className="countdown-label">Hours</span>
          </div>
          <span className="countdown-sep" aria-hidden="true">
            :
          </span>
          <div className="countdown-unit">
            <span className="countdown-value" data-testid="cd-minutes">
              {time.minutes}
            </span>
            <span className="countdown-label">Minutes</span>
          </div>
          <span className="countdown-sep" aria-hidden="true">
            :
          </span>
          <div className="countdown-unit">
            <span className="countdown-value" data-testid="cd-seconds">
              {time.seconds}
            </span>
            <span className="countdown-label">Seconds</span>
          </div>
        </div>
      )}
    </section>
  );
}
