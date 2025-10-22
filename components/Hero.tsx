'use client';
import { useState } from 'react';
import { trackEmailCapture } from '../lib/analytics';

export default function Hero({ product }: { product: any }) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const subscribe = async () => {
    if (!email.includes('@')) {
      setMessage('Please enter a valid email');
      return;
    }
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'hero' })
      });
      const data = await res.json();
      if (data.success) {
        setMessage(`Success! Use code ${data.coupon} for 10% off`);
        // Store email in localStorage for abandoned cart tracking
        localStorage.setItem('cozyflame_email', email);
        // Track email capture event
        trackEmailCapture(email, 'hero', data.coupon);
        setEmail('');
      } else {
        setMessage(data.error || 'Subscription failed');
      }
    } catch (err) {
      setMessage('Network error');
    } finally {
      setLoading(false);
    }
  };

  const displayPrice = product?.priceCents ? (product.priceCents / 100).toFixed(2) : '59.99';
  const isBundle = product?.type === 'BUNDLE';
  const savings = isBundle ? ' (Save $10!)' : '';

  return (
    <section style={{ padding: '3rem 1rem', background: 'linear-gradient(180deg, rgba(0,0,0,0.3), transparent)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 420px', gap: '2rem', alignItems: 'center' }}>
        <div>
          <div style={{ display: 'inline-block', background: '#f59e0b', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.75rem' }}>
            🔥 Best Value
          </div>
          <h1 style={{ fontSize: '2.5rem', margin: 0, lineHeight: 1.2 }}>Transform Your Space Into a Cozy Retreat</h1>
          <p style={{ color: '#f3f4f6', marginTop: '0.75rem', fontSize: '1.125rem' }}>Complete starter kit: Premium diffuser + 2 essential oils. Everything you need for the perfect ambiance.</p>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
            <button onClick={() => { window.location.href = `/product/${product?.slug}` }} style={{ padding: '1rem 2rem', background: 'linear-gradient(135deg, #ff6b35, #f59e0b)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 700, fontSize: '1.125rem', boxShadow: '0 4px 12px rgba(245,158,11,0.4)', cursor: 'pointer' }}>
              Get Starter Bundle — ${displayPrice}
            </button>
            <button onClick={() => { const el = document.getElementById('hero-email'); if (el) (el as HTMLInputElement).focus(); }} style={{ padding: '1rem 1.5rem', background: 'rgba(255,255,255,0.1)', color: 'white', border: '2px solid rgba(255,255,255,0.3)', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', backdropFilter: 'blur(10px)' }}>
              Claim 10% Off
            </button>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1.25rem', color: '#fff', alignItems: 'center', fontSize: '0.875rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              ✓ <strong>Free shipping over $50</strong>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              ✓ <strong>30-day guarantee</strong>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              ⭐ <strong>500+ 5-star reviews</strong>
            </div>
          </div>
        </div>

        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
            <img src={product?.imageUrl} alt={product?.title} style={{ width: 90, height: 90, objectFit: 'cover', borderRadius: 8, border: '2px solid #f3f4f6' }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.25rem' }}>{product?.title || 'Starter Bundle'}</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#10b981' }}>${displayPrice}</div>
              <div style={{ color: '#6b7280', fontSize: '0.75rem', textDecoration: 'line-through' }}>$69.98 value</div>
            </div>
          </div>

          <div style={{ background: '#fef3c7', padding: '0.75rem', borderRadius: '6px', marginBottom: '1rem', border: '1px solid #fbbf24' }}>
            <div style={{ fontSize: '0.875rem', color: '#92400e', fontWeight: 600 }}>
              🎁 Limited Time: Save $10 on your first order
            </div>
          </div>

          <div style={{ marginTop: '1rem' }}>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem', color: '#374151' }}>Get 10% off your first order</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input id="hero-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" style={{ flex: 1, padding: '0.75rem', borderRadius: 8, border: '1px solid #d1d5db', fontSize: '0.875rem' }} />
              <button onClick={subscribe} disabled={loading} style={{ padding: '0.75rem 1rem', background: '#10b981', color: 'white', border: 'none', borderRadius: 8, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}>{loading ? '...' : 'Claim'}</button>
            </div>
            {message && <div style={{ marginTop: '0.75rem', fontSize: '0.875rem', color: message.includes('Success') ? '#10b981' : '#ef4444', fontWeight: 600 }}>{message}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
