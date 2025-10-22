import { notFound } from 'next/navigation';
import { readJSON } from '../../../lib/jsonstore';
import { getTracking } from '../../../lib/aliexpress';

export default async function TrackOrder({ params }: { params: { orderId: string } }) {
  const orders = await readJSON('orders.json') as any[];
  const order = orders.find((o: any) => o.id === params.orderId);

  if (!order) {
    return notFound();
  }

  // Mock tracking data from AliExpress
  const tracking = await getTracking(order.id);

  const statusSteps = [
    { status: 'PAID', label: 'Order Placed', completed: true },
    { status: 'PROCESSING', label: 'Processing', completed: order.status !== 'PAID' },
    { status: 'SHIPPED', label: 'Shipped', completed: order.status === 'SHIPPED' || order.status === 'DELIVERED' },
    { status: 'DELIVERED', label: 'Delivered', completed: order.status === 'DELIVERED' }
  ];

  const formatCents = (cents: number) => `$${(cents / 100).toFixed(2)}`;
  const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString();

  return (
    <div className="container py-20">
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Track Order</h1>
      <p style={{ color: '#6b7280', marginBottom: '2rem' }}>Order ID: {order.id}</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Order Details</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#6b7280' }}>Email:</span>
              <span style={{ fontWeight: '500' }}>{order.email}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#6b7280' }}>Total:</span>
              <span style={{ fontWeight: '600' }}>{formatCents(order.totalCents)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#6b7280' }}>Payment Method:</span>
              <span style={{ textTransform: 'capitalize' }}>{order.paymentMethod}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#6b7280' }}>Order Date:</span>
              <span>{formatDate(order.createdAt)}</span>
            </div>
          </div>
        </div>

        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Shipping Address</h2>
          <div style={{ color: '#374151' }}>
            <p>{order.shippingAddress.address}</p>
            <p>{order.shippingAddress.city}, {order.shippingAddress.zip}</p>
          </div>
        </div>
      </div>

      <div style={{ background: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '2rem' }}>Tracking Status</h2>
        
        <div style={{ position: 'relative' }}>
          {statusSteps.map((step, idx) => (
            <div key={step.status} style={{ display: 'flex', alignItems: 'start', gap: '1rem', marginBottom: idx < statusSteps.length - 1 ? '2rem' : 0 }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{
                  width: '2.5rem',
                  height: '2.5rem',
                  borderRadius: '50%',
                  background: step.completed ? '#10b981' : '#e5e7eb',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: '600',
                  fontSize: '1.125rem'
                }}>
                  {step.completed ? '✓' : idx + 1}
                </div>
                {idx < statusSteps.length - 1 && (
                  <div style={{
                    width: '2px',
                    height: '2rem',
                    background: step.completed ? '#10b981' : '#e5e7eb',
                    marginTop: '0.5rem'
                  }} />
                )}
              </div>
              <div style={{ flex: 1, paddingTop: '0.375rem' }}>
                <h3 style={{ fontWeight: '600', fontSize: '1.125rem', marginBottom: '0.25rem', color: step.completed ? '#10b981' : '#6b7280' }}>
                  {step.label}
                </h3>
                {step.completed && (
                  <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                    Completed on {formatDate(order.createdAt)}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {tracking && tracking.carrier && (
        <div style={{ background: '#eff6ff', padding: '1.5rem', borderRadius: '8px', border: '1px solid #bfdbfe' }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '0.75rem' }}>Tracking Information</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem' }}>
            <div><strong>Carrier:</strong> {tracking.carrier}</div>
            <div><strong>Tracking Number:</strong> <span style={{ fontFamily: 'monospace' }}>{tracking.trackingNumber}</span></div>
            <div><strong>Estimated Delivery:</strong> {tracking.estimatedDelivery}</div>
          </div>
        </div>
      )}

      <div style={{ marginTop: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Order Items</h2>
        <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
          {order.items.map((item: any, idx: number) => (
            <div key={idx} style={{ padding: '1rem', borderBottom: idx < order.items.length - 1 ? '1px solid #e5e7eb' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontWeight: '600' }}>{item.title}</h3>
                <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>Qty: {item.qty}</p>
              </div>
              <div style={{ fontWeight: '600' }}>{formatCents(item.priceCents * item.qty)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
