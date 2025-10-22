'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface ChatLog {
  timestamp: string;
  role: string;
  message: string;
  sessionId?: string;
}

export default function AdminChatbot() {
  const router = useRouter();
  const [logs, setLogs] = useState<ChatLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cookies = document.cookie.split(';').map(c => c.trim());
    const authCookie = cookies.find(c => c.startsWith('admin_session='));
    
    if (!authCookie) {
      router.push('/admin');
      return;
    }

    loadLogs();
  }, [router]);

  const loadLogs = async () => {
    try {
      const res = await fetch('/api/admin/chatbot');
      const data = await res.json();
      setLogs(data.logs || []);
    } catch (err) {
      console.error('Failed to load logs', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr: string) => new Date(dateStr).toLocaleString();

  if (loading) {
    return <div className="container py-20">Loading...</div>;
  }

  return (
    <div className="container py-20">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Chatbot Logs</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link href="/admin/orders" style={{ padding: '0.5rem 1rem', background: '#6366f1', color: 'white', borderRadius: '4px', textDecoration: 'none' }}>
            Orders
          </Link>
          <Link href="/admin/products" style={{ padding: '0.5rem 1rem', background: '#6366f1', color: 'white', borderRadius: '4px', textDecoration: 'none' }}>
            Products
          </Link>
          <Link href="/admin/coupons" style={{ padding: '0.5rem 1rem', background: '#6366f1', color: 'white', borderRadius: '4px', textDecoration: 'none' }}>
            Coupons
          </Link>
        </div>
      </div>

      <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', padding: '1.5rem' }}>
        {logs.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#6b7280', padding: '2rem' }}>No chat logs yet</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {logs.map((log, idx) => (
              <div
                key={idx}
                style={{
                  padding: '1rem',
                  background: log.role === 'user' ? '#eff6ff' : '#f9fafb',
                  borderLeft: `4px solid ${log.role === 'user' ? '#3b82f6' : '#6b7280'}`,
                  borderRadius: '4px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontWeight: '600', textTransform: 'capitalize' }}>
                    {log.role}
                  </span>
                  <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                    {formatDate(log.timestamp)}
                  </span>
                </div>
                <p style={{ margin: 0, color: '#374151' }}>{log.message}</p>
                {log.sessionId && (
                  <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.75rem', color: '#9ca3af', fontFamily: 'monospace' }}>
                    Session: {log.sessionId}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <p style={{ marginTop: '1rem', color: '#6b7280', fontSize: '0.875rem' }}>
        Total: {logs.length} message{logs.length !== 1 ? 's' : ''}
      </p>
    </div>
  );
}
