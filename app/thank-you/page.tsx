import Link from 'next/link';

export default function ThankYouPage({ searchParams }: { searchParams: { orderId?: string } }) {
  const orderId = searchParams.orderId || 'unknown'
  return (
    <div className="container py-20">
      <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>Thank You for Your Order!</h1>
        <p style={{ color: '#6b7280', marginBottom: '0.5rem' }}>Order ID: <span style={{ fontFamily: 'monospace', fontWeight: '500' }}>{orderId}</span></p>
        <p style={{ color: '#6b7280', marginBottom: '2rem' }}>We'll send a confirmation email shortly.</p>
        <Link
          href={`/track/${orderId}`}
          style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            background: '#2563eb',
            color: 'white',
            borderRadius: '4px',
            textDecoration: 'none',
            fontWeight: '600',
            marginRight: '1rem'
          }}
        >
          Track Your Order
        </Link>
        <Link
          href="/"
          style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            background: '#6b7280',
            color: 'white',
            borderRadius: '4px',
            textDecoration: 'none',
            fontWeight: '600'
          }}
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}
