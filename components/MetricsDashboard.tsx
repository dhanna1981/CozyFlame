'use client'

import { useEffect, useState } from 'react'

type Metrics = {
  today: any
  week: any
  allTime: any
  metrics: any
  goal: any
  recentOrders: any[]
}

export default function MetricsDashboard() {
  const [metrics, setMetrics] = useState<Metrics | null>(null)
  const [loading, setLoading] = useState(true)
  const [lastUpdate, setLastUpdate] = useState<string>('')

  const fetchMetrics = async () => {
    try {
      const res = await fetch('/api/metrics')
      const data = await res.json()
      if (data.success) {
        setMetrics(data)
        setLastUpdate(new Date().toLocaleTimeString())
      }
    } catch (err) {
      console.error('Metrics fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMetrics()
    // Auto-refresh every 5 minutes
    const interval = setInterval(fetchMetrics, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <div style={{ fontSize: '1.5rem' }}>📊 Loading metrics...</div>
      </div>
    )
  }

  if (!metrics) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: '#ef4444' }}>
        Failed to load metrics
      </div>
    )
  }

  const goalPercent = parseFloat(metrics.goal.progress)
  const isOnTrack = metrics.goal.onTrack

  return (
    <div style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto', background: '#f9fafb', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '2px solid #e5e7eb' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, margin: 0, color: '#111827' }}>
          📊 CozyFlame Metrics Dashboard
        </h1>
        <p style={{ marginTop: '0.5rem', color: '#6b7280', fontSize: '0.875rem' }}>
          Last updated: {lastUpdate} • Auto-refreshes every 5 minutes
        </p>
      </div>

      {/* Goal Progress - Featured */}
      <div style={{ 
        background: 'linear-gradient(135deg, #10b981, #059669)', 
        color: 'white', 
        padding: '2rem', 
        borderRadius: '16px',
        marginBottom: '2rem',
        boxShadow: '0 10px 30px rgba(16,185,129,0.2)'
      }}>
        <div style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem', opacity: 0.9 }}>
          🎯 $1M PROFIT GOAL TRACKER
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '1rem' }}>
          <div>
            <div style={{ fontSize: '0.75rem', opacity: 0.8, marginBottom: '0.25rem' }}>Current Profit</div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>${metrics.goal.current}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', opacity: 0.8, marginBottom: '0.25rem' }}>Remaining</div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>${metrics.goal.remaining}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', opacity: 0.8, marginBottom: '0.25rem' }}>Days Left</div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>{metrics.goal.daysRemaining}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', opacity: 0.8, marginBottom: '0.25rem' }}>Daily Profit Needed</div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>${metrics.goal.dailyProfitNeeded}</div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div style={{ marginTop: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.5rem' }}>
            <span>Progress: {metrics.goal.progress}</span>
            <span>{isOnTrack ? '✓ On Track' : '⚠️ Behind Target'}</span>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: '8px', height: '12px', overflow: 'hidden' }}>
            <div style={{ 
              background: 'white', 
              height: '100%', 
              width: `${Math.min(goalPercent, 100)}%`,
              transition: 'width 0.5s'
            }} />
          </div>
        </div>
      </div>

      {/* Today's Performance */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', color: '#111827' }}>
          📈 Today's Performance
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <MetricCard title="Orders" value={metrics.today.orders} color="#3b82f6" />
          <MetricCard title="Revenue" value={`$${metrics.today.revenue}`} color="#10b981" />
          <MetricCard title="Profit" value={`$${metrics.today.profit}`} color="#059669" />
          <MetricCard title="Email Captures" value={metrics.today.emailCaptures} color="#8b5cf6" />
          <MetricCard title="Abandoned Carts" value={metrics.today.abandonedCarts} color="#f59e0b" />
        </div>
      </div>

      {/* This Week */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', color: '#111827' }}>
          📅 This Week
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <MetricCard title="Total Orders" value={metrics.week.orders} color="#3b82f6" />
          <MetricCard title="Total Revenue" value={`$${metrics.week.revenue}`} color="#10b981" />
          <MetricCard title="Total Profit" value={`$${metrics.week.profit}`} color="#059669" />
          <MetricCard title="Avg Daily Profit" value={`$${metrics.week.avgDailyProfit}`} color="#8b5cf6" />
        </div>
      </div>

      {/* Key Metrics */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', color: '#111827' }}>
          🎯 Key Performance Indicators
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <MetricCard title="AOV (Avg Order Value)" value={`$${metrics.allTime.aov}`} color="#10b981" />
          <MetricCard title="Conversion Rate" value={metrics.metrics.conversionRate} color="#3b82f6" />
          <MetricCard title="Cart Recovery" value={metrics.metrics.cartRecoveryRate} color="#f59e0b" />
          <MetricCard title="ROAS" value={metrics.metrics.roas} color="#8b5cf6" />
        </div>
      </div>

      {/* Recent Orders */}
      <div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', color: '#111827' }}>
          🛒 Recent Orders
        </h2>
        <div style={{ background: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
          {metrics.recentOrders.length === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#9ca3af' }}>
              No orders yet
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={{ background: '#f3f4f6' }}>
                <tr>
                  <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 600, color: '#374151' }}>Order ID</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 600, color: '#374151' }}>Items</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 600, color: '#374151' }}>Total</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 600, color: '#374151' }}>Date</th>
                </tr>
              </thead>
              <tbody>
                {metrics.recentOrders.map((order: any, idx: number) => (
                  <tr key={idx} style={{ borderTop: '1px solid #e5e7eb' }}>
                    <td style={{ padding: '1rem', fontSize: '0.875rem', color: '#111827', fontFamily: 'monospace' }}>{order.orderId.substring(0, 8)}...</td>
                    <td style={{ padding: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>{order.items} items</td>
                    <td style={{ padding: '1rem', fontSize: '0.875rem', color: '#10b981', fontWeight: 600 }}>${order.total}</td>
                    <td style={{ padding: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>{new Date(order.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}

function MetricCard({ title, value, color }: { title: string; value: string | number; color: string }) {
  return (
    <div style={{ 
      background: 'white', 
      padding: '1.5rem', 
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
      borderLeft: `4px solid ${color}`
    }}>
      <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>
        {title}
      </div>
      <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#111827' }}>
        {value}
      </div>
    </div>
  )
}
