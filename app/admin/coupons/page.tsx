'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Coupon {
  code: string;
  type: string;
  value: number;
  active: boolean;
}

export default function AdminCoupons() {
  const router = useRouter();
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [newCoupon, setNewCoupon] = useState({ code: '', type: 'PERCENT', value: 10 });

  useEffect(() => {
    const cookies = document.cookie.split(';').map(c => c.trim());
    const authCookie = cookies.find(c => c.startsWith('admin_session='));
    
    if (!authCookie) {
      router.push('/admin');
      return;
    }

    loadCoupons();
  }, [router]);

  const loadCoupons = async () => {
    try {
      const res = await fetch('/api/admin/coupons');
      const data = await res.json();
      setCoupons(data.coupons || []);
    } catch (err) {
      console.error('Failed to load coupons', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleActive = async (code: string, currentStatus: boolean) => {
    try {
      const res = await fetch('/api/admin/coupons', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, active: !currentStatus })
      });

      if (res.ok) {
        loadCoupons();
      }
    } catch (err) {
      alert('Failed to update coupon');
    }
  };

  const addCoupon = async () => {
    if (!newCoupon.code.trim()) {
      alert('Coupon code required');
      return;
    }

    try {
      const res = await fetch('/api/admin/coupons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newCoupon, active: true })
      });

      if (res.ok) {
        setShowAdd(false);
        setNewCoupon({ code: '', type: 'PERCENT', value: 10 });
        loadCoupons();
      } else {
        alert('Failed to add coupon');
      }
    } catch (err) {
      alert('Failed to add coupon');
    }
  };

  if (loading) {
    return <div className="container py-20">Loading...</div>;
  }

  return (
    <div className="container py-20">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Coupons Management</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link href="/admin/orders" style={{ padding: '0.5rem 1rem', background: '#6366f1', color: 'white', borderRadius: '4px', textDecoration: 'none' }}>
            Orders
          </Link>
          <Link href="/admin/products" style={{ padding: '0.5rem 1rem', background: '#6366f1', color: 'white', borderRadius: '4px', textDecoration: 'none' }}>
            Products
          </Link>
          <Link href="/admin/chatbot" style={{ padding: '0.5rem 1rem', background: '#6366f1', color: 'white', borderRadius: '4px', textDecoration: 'none' }}>
            Chatbot Logs
          </Link>
        </div>
      </div>

      <button
        onClick={() => setShowAdd(!showAdd)}
        style={{
          marginBottom: '1rem',
          padding: '0.5rem 1rem',
          background: '#10b981',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontWeight: '600',
          cursor: 'pointer'
        }}
      >
        {showAdd ? 'Cancel' : '+ Add Coupon'}
      </button>

      {showAdd && (
        <div style={{ background: '#f9fafb', padding: '1.5rem', borderRadius: '8px', marginBottom: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '1rem', alignItems: 'end' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Code</label>
              <input
                type="text"
                value={newCoupon.code}
                onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value.toUpperCase() })}
                placeholder="SAVE20"
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '4px'
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Type</label>
              <select
                value={newCoupon.type}
                onChange={(e) => setNewCoupon({ ...newCoupon, type: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '4px'
                }}
              >
                <option value="PERCENT">Percent</option>
                <option value="FIXED">Fixed Amount</option>
                <option value="B2G1">Buy 2 Get 1 Free</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Value</label>
              <input
                type="number"
                value={newCoupon.value}
                onChange={(e) => setNewCoupon({ ...newCoupon, value: parseInt(e.target.value) || 0 })}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '4px'
                }}
              />
            </div>
            <button
              onClick={addCoupon}
              style={{
                padding: '0.5rem 1.5rem',
                background: '#2563eb',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Add
            </button>
          </div>
        </div>
      )}

      <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f3f4f6', borderBottom: '2px solid #e5e7eb' }}>
              <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Code</th>
              <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Type</th>
              <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Value</th>
              <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Status</th>
              <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {coupons.map(coupon => (
              <tr key={coupon.code} style={{ borderBottom: '1px solid #e5e7eb' }}>
                <td style={{ padding: '1rem', fontFamily: 'monospace', fontWeight: '600', fontSize: '1rem' }}>
                  {coupon.code}
                </td>
                <td style={{ padding: '1rem' }}>
                  <span style={{
                    padding: '0.25rem 0.5rem',
                    background: '#dbeafe',
                    color: '#1e40af',
                    borderRadius: '4px',
                    fontSize: '0.75rem',
                    fontWeight: '600'
                  }}>
                    {coupon.type}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>
                  {coupon.type === 'PERCENT' ? `${coupon.value}%` : 
                   coupon.type === 'FIXED' ? `$${(coupon.value / 100).toFixed(2)}` : 
                   'Special'}
                </td>
                <td style={{ padding: '1rem' }}>
                  <span style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    background: coupon.active ? '#d1fae5' : '#fee',
                    color: coupon.active ? '#065f46' : '#991b1b'
                  }}>
                    {coupon.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>
                  <button
                    onClick={() => toggleActive(coupon.code, coupon.active)}
                    style={{
                      padding: '0.375rem 0.75rem',
                      background: '#6366f1',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      fontSize: '0.875rem',
                      cursor: 'pointer'
                    }}
                  >
                    Toggle
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
