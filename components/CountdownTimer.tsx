'use client'

import { useState, useEffect } from 'react'

type CountdownTimerProps = {
  endDate?: Date
  label?: string
  urgencyLevel?: 'low' | 'medium' | 'high'
}

export default function CountdownTimer({ 
  endDate = new Date(Date.now() + 24 * 60 * 60 * 1000), // Default: 24 hours from now
  label = 'Sale Ends In',
  urgencyLevel = 'medium'
}: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = endDate.getTime() - Date.now()
      
      if (difference > 0) {
        return {
          hours: Math.floor(difference / (1000 * 60 * 60)),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        }
      }
      return { hours: 0, minutes: 0, seconds: 0 }
    }

    setTimeLeft(calculateTimeLeft())
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000)

    return () => clearInterval(timer)
  }, [endDate])

  const bgColors = {
    low: '#dbeafe',
    medium: '#fef3c7',
    high: '#fee2e2',
  }

  const textColors = {
    low: '#1e40af',
    medium: '#92400e',
    high: '#991b1b',
  }

  const borderColors = {
    low: '#3b82f6',
    medium: '#f59e0b',
    high: '#ef4444',
  }

  return (
    <div
      style={{
        background: bgColors[urgencyLevel],
        border: `2px solid ${borderColors[urgencyLevel]}`,
        borderRadius: '8px',
        padding: '1rem',
        textAlign: 'center',
      }}
    >
      <div style={{ fontSize: '0.875rem', fontWeight: 600, color: textColors[urgencyLevel], marginBottom: '0.5rem' }}>
        ⏰ {label}
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ minWidth: '50px' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: textColors[urgencyLevel] }}>
            {String(timeLeft.hours).padStart(2, '0')}
          </div>
          <div style={{ fontSize: '0.625rem', color: textColors[urgencyLevel], opacity: 0.8 }}>HOURS</div>
        </div>
        <div style={{ fontSize: '1.25rem', fontWeight: 700, color: textColors[urgencyLevel] }}>:</div>
        <div style={{ minWidth: '50px' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: textColors[urgencyLevel] }}>
            {String(timeLeft.minutes).padStart(2, '0')}
          </div>
          <div style={{ fontSize: '0.625rem', color: textColors[urgencyLevel], opacity: 0.8 }}>MINS</div>
        </div>
        <div style={{ fontSize: '1.25rem', fontWeight: 700, color: textColors[urgencyLevel] }}>:</div>
        <div style={{ minWidth: '50px' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: textColors[urgencyLevel] }}>
            {String(timeLeft.seconds).padStart(2, '0')}
          </div>
          <div style={{ fontSize: '0.625rem', color: textColors[urgencyLevel], opacity: 0.8 }}>SECS</div>
        </div>
      </div>
    </div>
  )
}
