import { Metadata } from 'next'
import { readJSON } from '../../lib/jsonstore'

export const metadata: Metadata = {
  title: 'Metrics Dashboard - CozyFlame',
  description: 'Real-time performance tracking for the $1M profit goal',
}

export default async function MetricsPage() {
  // Fetch metrics server-side
  const orders = await readJSON('orders.json').catch(() => ({ orders: [] }))
  const newsletter = await readJSON('newsletter.json').catch(() => ({ subscribers: [] }))
  const abandonedCarts = await readJSON('abandoned_carts.json').catch(() => ({ carts: [] }))

  const allOrders = orders.orders || []
  const allSubscribers = newsletter.subscribers || []
  
  // Calculate metrics
  const totalRevenue = allOrders.reduce((sum: number, o: any) => sum + (o.totalCents || 0), 0) / 100
  const totalProfit = totalRevenue * 0.60 // 60% avg margin
  const targetProfit = 1000000
  const daysRemaining = Math.ceil((new Date('2025-12-25').getTime() - Date.now()) / (1000 * 60 * 60 * 24))
  const dailyProfitNeeded = daysRemaining > 0 ? ((targetProfit - totalProfit) / daysRemaining).toFixed(2) : '0.00'
  const progressPercent = ((totalProfit / targetProfit) * 100).toFixed(2)
  const aov = allOrders.length > 0 ? (totalRevenue / allOrders.length).toFixed(2) : '0.00'

  return (
    <div style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto', background: '#f9fafb', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '2px solid #e5e7eb' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, margin: 0, color: '#111827' }}>
          📊 CozyFlame Metrics Dashboard
        </h1>
        <p style={{ marginTop: '0.5rem', color: '#6b7280', fontSize: '0.875rem' }}>
          Real-time profit tracking • Updated: {new Date().toLocaleString()}
        </p>
      </div>

      {/* Goal Progress */}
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
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>${totalProfit.toFixed(2)}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', opacity: 0.8, marginBottom: '0.25rem' }}>Remaining</div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>${(targetProfit - totalProfit).toFixed(2)}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', opacity: 0.8, marginBottom: '0.25rem' }}>Days Left</div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>{daysRemaining}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', opacity: 0.8, marginBottom: '0.25rem' }}>Daily Profit Needed</div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>${dailyProfitNeeded}</div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div style={{ marginTop: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.5rem' }}>
            <span>Progress: {progressPercent}%</span>
            <span>{parseFloat(progressPercent) > 0 ? '✓ On Track' : '⚠️ No Sales Yet'}</span>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: '8px', height: '12px', overflow: 'hidden' }}>
            <div style={{ 
              background: 'white', 
              height: '100%', 
              width: `${Math.min(parseFloat(progressPercent), 100)}%`,
              transition: 'width 0.5s'
            }} />
          </div>
        </div>
      </div>

      {/* Key Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <StatCard title="Total Orders" value={allOrders.length.toString()} color="#3b82f6" />
        <StatCard title="Total Revenue" value={`$${totalRevenue.toFixed(2)}`} color="#10b981" />
        <StatCard title="Total Profit" value={`$${totalProfit.toFixed(2)}`} color="#059669" />
        <StatCard title="Email Subscribers" value={allSubscribers.length.toString()} color="#8b5cf6" />
        <StatCard title="Avg Order Value" value={`$${aov}`} color="#f59e0b" />
      </div>

      {/* Recent Orders */}
      <div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', color: '#111827' }}>
          🛒 Recent Orders
        </h2>
        <div style={{ background: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', padding: '1.5rem' }}>
          {allOrders.length === 0 ? (
            <div style={{ textAlign: 'center', color: '#9ca3af', padding: '2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎯</div>
              <div style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>No orders yet</div>
              <div style={{ fontSize: '0.875rem' }}>Start driving traffic to begin tracking sales!</div>
            </div>
          ) : (
            <div>
              {allOrders.slice(0, 10).map((order: any, idx: number) => (
                <div key={idx} style={{ 
                  padding: '1rem', 
                  borderBottom: idx < 9 ? '1px solid #e5e7eb' : 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <div style={{ fontSize: '0.875rem', fontFamily: 'monospace', color: '#6b7280' }}>
                      {order.orderId?.substring(0, 12)}...
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.25rem' }}>
                      {new Date(order.createdAt).toLocaleString()}
                    </div>
                  </div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: '#10b981' }}>
                    ${(order.totalCents / 100).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Instructions */}
      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: '#fffbeb', 
        border: '2px solid #fbbf24',
        borderRadius: '12px'
      }}>
        <div style={{ fontSize: '1rem', fontWeight: 700, color: '#92400e', marginBottom: '0.5rem' }}>
          💡 Next Steps to Hit $1M
        </div>
        <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#92400e', fontSize: '0.875rem', lineHeight: 1.8 }}>
          <li>Launch Meta Ads campaign ($500/day) - Target: 3.0x ROAS</li>
          <li>Create 3 ad creatives (use Canva for quick designs)</li>
          <li>Monitor this dashboard daily for ROAS and profit tracking</li>
          <li>Order supplier samples to verify quality ($150)</li>
          <li>Set up email automation for abandoned cart recovery</li>
        </ul>
        <div style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#92400e' }}>
          📚 See <strong>QUICK_START.md</strong> for detailed action items
        </div>
      </div>
    </div>
  )
}

function StatCard({ title, value, color }: { title: string; value: string; color: string }) {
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
