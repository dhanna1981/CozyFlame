'use client'

import { useState, useEffect } from 'react'

type StockWarningProps = {
  stock: number
  threshold?: number
  productName?: string
}

export default function StockWarning({ stock, threshold = 10, productName = 'this item' }: StockWarningProps) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    // Show with slight delay for better UX
    const timer = setTimeout(() => setShow(true), 300)
    return () => clearTimeout(timer)
  }, [])

  if (stock > threshold || !show) return null

  const urgencyLevel = stock <= 3 ? 'critical' : stock <= 7 ? 'high' : 'medium'

  const colors = {
    critical: { bg: '#fee2e2', text: '#991b1b', border: '#ef4444' },
    high: { bg: '#fed7aa', text: '#9a3412', border: '#f97316' },
    medium: { bg: '#fef3c7', text: '#92400e', border: '#f59e0b' },
  }

  const emoji = {
    critical: '🔥',
    high: '⚠️',
    medium: '📦',
  }

  return (
    <div
      style={{
        background: colors[urgencyLevel].bg,
        border: `2px solid ${colors[urgencyLevel].border}`,
        borderRadius: '8px',
        padding: '0.75rem 1rem',
        marginBottom: '1rem',
        animation: urgencyLevel === 'critical' ? 'pulse 2s infinite' : 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span style={{ fontSize: '1.25rem' }}>{emoji[urgencyLevel]}</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '0.875rem', fontWeight: 700, color: colors[urgencyLevel].text }}>
            {urgencyLevel === 'critical' && `Only ${stock} left in stock!`}
            {urgencyLevel === 'high' && `Low stock: ${stock} remaining`}
            {urgencyLevel === 'medium' && `Limited availability: ${stock} left`}
          </div>
          <div style={{ fontSize: '0.75rem', color: colors[urgencyLevel].text, opacity: 0.9, marginTop: '0.125rem' }}>
            Order soon before it's gone!
          </div>
        </div>
      </div>
    </div>
  )
}
