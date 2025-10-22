'use client';
import { useState, useEffect } from 'react';

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Set target date to 7 days from now
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 7);
    targetDate.setHours(23, 59, 59, 999);

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance < 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  const pad = (num: number) => String(num).padStart(2, '0');

  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', fontSize: '2rem', fontWeight: 'bold' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ background: 'white', padding: '1rem 1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          {pad(timeLeft.days)}
        </div>
        <div style={{ fontSize: '0.875rem', marginTop: '0.5rem', fontWeight: 'normal', color: '#92400e' }}>Days</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ background: 'white', padding: '1rem 1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          {pad(timeLeft.hours)}
        </div>
        <div style={{ fontSize: '0.875rem', marginTop: '0.5rem', fontWeight: 'normal', color: '#92400e' }}>Hours</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ background: 'white', padding: '1rem 1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          {pad(timeLeft.minutes)}
        </div>
        <div style={{ fontSize: '0.875rem', marginTop: '0.5rem', fontWeight: 'normal', color: '#92400e' }}>Minutes</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ background: 'white', padding: '1rem 1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          {pad(timeLeft.seconds)}
        </div>
        <div style={{ fontSize: '0.875rem', marginTop: '0.5rem', fontWeight: 'normal', color: '#92400e' }}>Seconds</div>
      </div>
    </div>
  );
}
