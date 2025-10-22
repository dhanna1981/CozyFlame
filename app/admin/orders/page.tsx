'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Order {
  id: string;
  email: string;
  totalCents: number;
  status: string;
  paymentMethod: string;
  createdAt: string;
  coupon?: string;
}

export default function AdminOrders() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    // Check auth
    const cookies = document.cookie.split(';').map(c => c.trim());
    const authCookie = cookies.find(c => c.startsWith('admin_session='));
    
    if (!authCookie) {
      router.push('/admin');
      return;
    }

    loadOrders();
  }, [router]);

  const loadOrders = async () => {
    try {
      const res = await fetch('/api/admin/orders');
      const data = await res.json();
      setOrders(data.orders || []);
    } catch (err) {
      console.error('Failed to load orders', err);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    document.cookie = 'admin_session=; path=/; max-age=0';
    router.push('/admin');
  };

  const filteredOrders = filter === 'ALL' 
    ? orders 
    : orders.filter(o => o.status === filter);

  const formatCents = (cents: number) => `$${(cents / 100).toFixed(2)}`;
  const formatDate = (dateStr: string) => new Date(dateStr).toLocaleString();

  if (loading) {
    return <div className="container py-20">Loading...</div>;
  }

  return (
    <div className="container py-20">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Orders Management</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link href="/admin/products" style={{ padding: '0.5rem 1rem', background: '#6366f1', color: 'white', borderRadius: '4px', textDecoration: 'none' }}>
            Products
          </Link>
          <Link href="/admin/coupons" style={{ padding: '0.5rem 1rem', background: '#6366f1', color: 'white', borderRadius: '4px', textDecoration: 'none' }}>
            Coupons
          </Link>
          <Link href="/admin/chatbot" style={{ padding: '0.5rem 1rem', background: '#6366f1', color: 'white', borderRadius: '4px', textDecoration: 'none' }}>
            Chatbot Logs
          </Link>
          <button onClick={logout} style={{ padding: '0.5rem 1rem', background: '#dc2626', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Logout
          </button>
        </div>
      </div>

      <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem' }}>
        {['ALL', 'PAID', 'PENDING', 'SHIPPED', 'DELIVERED'].map(s => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            style={{
              padding: '0.5rem 1rem',
              background: filter === s ? '#2563eb' : '#e5e7eb',
              color: filter === s ? 'white' : '#374151',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: filter === s ? '600' : '400'
            }}
          >
            {s}
          </button>
        ))}
      </div>

      <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f3f4f6', borderBottom: '2px solid #e5e7eb' }}>
              <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Order ID</th>
              <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Email</th>
              <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Total</th>
              <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Payment</th>
              <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Status</th>
              <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Coupon</th>
              <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Created</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ padding: '2rem', textAlign: 'center', color: '#6b7280' }}>
                  No orders found
                </td>
              </tr>
            ) : (
              filteredOrders.map(order => (
                <tr key={order.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '1rem', fontFamily: 'monospace', fontSize: '0.875rem' }}>
                    {order.id.substring(0, 8)}...
                  </td>
                  <td style={{ padding: '1rem' }}>{order.email}</td>
                  <td style={{ padding: '1rem', fontWeight: '600' }}>{formatCents(order.totalCents)}</td>
                  <td style={{ padding: '1rem', textTransform: 'capitalize' }}>{order.paymentMethod}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{
                      padding: '0.25rem 0.75rem',
                      borderRadius: '9999px',
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      background: order.status === 'PAID' ? '#d1fae5' : order.status === 'SHIPPED' ? '#dbeafe' : '#fee',
                      color: order.status === 'PAID' ? '#065f46' : order.status === 'SHIPPED' ? '#1e40af' : '#991b1b'
                    }}>
                      {order.status}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', fontFamily: 'monospace', fontSize: '0.875rem' }}>
                    {order.coupon || '—'}
                  </td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>
                    {formatDate(order.createdAt)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p style={{ marginTop: '1rem', color: '#6b7280', fontSize: '0.875rem' }}>
        Total: {filteredOrders.length} order{filteredOrders.length !== 1 ? 's' : ''}
      </p>
    </div>
  );
}
