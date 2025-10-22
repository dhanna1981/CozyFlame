'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import MetricsDashboard from '../../components/MetricsDashboard';

interface Product {
  id: string;
  slug: string;
  title: string;
  type: string;
  priceCents: number;
  stock?: number;
  isActive?: boolean;
  description?: string;
  scentNotes?: string;
  volumeMl?: number;
  imageUrl?: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'metrics' | 'products' | 'orders' | 'coupons' | 'chatbot'>('metrics');

  // Products state
  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [newProduct, setNewProduct] = useState({
    title: '',
    slug: '',
    type: 'OIL',
    priceCents: 995,
    description: '',
    scentNotes: '',
    volumeMl: 10,
    stock: 100,
    imageUrl: ''
  });

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    const cookies = document.cookie.split(';').map(c => c.trim());
    const authCookie = cookies.find(c => c.startsWith('admin_session='));
    
    if (authCookie) {
      setIsAuthenticated(true);
      loadProducts();
    }
    setLoading(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setError('');

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });

      const data = await res.json();
      
      if (data.success) {
        document.cookie = `admin_session=${data.token}; path=/; max-age=86400`;
        setIsAuthenticated(true);
        loadProducts();
      } else {
        setError(data.error || 'Invalid password');
      }
    } catch (err) {
      setError('Login failed');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    document.cookie = 'admin_session=; path=/; max-age=0';
    setIsAuthenticated(false);
    setPassword('');
  };

  const loadProducts = async () => {
    setProductsLoading(true);
    try {
      const res = await fetch('/api/admin/products');
      const data = await res.json();
      setProducts(data.products || []);
    } catch (err) {
      console.error('Failed to load products', err);
    } finally {
      setProductsLoading(false);
    }
  };

  const toggleActive = async (productId: string, currentStatus: boolean) => {
    try {
      const res = await fetch('/api/admin/products', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, isActive: !currentStatus })
      });

      if (res.ok) {
        loadProducts();
      }
    } catch (err) {
      alert('Failed to update product');
    }
  };

  const deleteProduct = async (productId: string, title: string) => {
    if (!confirm(`Are you sure you want to permanently delete "${title}"? This cannot be undone.`)) {
      return;
    }

    try {
      const res = await fetch('/api/admin/products', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId })
      });

      if (res.ok) {
        loadProducts();
      } else {
        alert('Failed to delete product');
      }
    } catch (err) {
      alert('Failed to delete product');
    }
  };

  const createProduct = async () => {
    if (!newProduct.title || !newProduct.slug) {
      alert('Title and slug are required');
      return;
    }

    try {
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct)
      });

      if (res.ok) {
        setShowAddForm(false);
        setNewProduct({ title: '', slug: '', type: 'OIL', priceCents: 995, description: '', scentNotes: '', volumeMl: 10, stock: 100, imageUrl: '' });
        loadProducts();
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to create product');
      }
    } catch (err) {
      alert('Failed to create product');
    }
  };

  const updateProduct = async () => {
    if (!editingProduct || !editingProduct.title || !editingProduct.slug) {
      alert('Title and slug are required');
      return;
    }

    try {
      const res = await fetch('/api/admin/products', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingProduct)
      });

      if (res.ok) {
        setEditingProduct(null);
        loadProducts();
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to update product');
      }
    } catch (err) {
      alert('Failed to update product');
    }
  };

  const formatCents = (cents: number) => `$${(cents / 100).toFixed(2)}`;

  // Login Screen
  if (loading) {
    return <div className="container py-20">Loading...</div>;
  }

  if (!isAuthenticated) {
    return (
      <div className="container py-20">
        <div style={{ maxWidth: '400px', margin: '0 auto', background: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '1.5rem', textAlign: 'center' }}>🔥 CozyFlame Admin</h1>
          
          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Admin Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '1rem'
                }}
                placeholder="Enter admin password"
              />
            </div>

            {error && (
              <div style={{ background: '#fee', color: '#c00', padding: '0.5rem', borderRadius: '4px', marginBottom: '1rem', fontSize: '0.875rem' }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              style={{
                width: '100%',
                padding: '0.75rem',
                background: '#2563eb',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: loginLoading ? 'not-allowed' : 'pointer',
                opacity: loginLoading ? 0.7 : 1
              }}
            >
              {loginLoading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <p style={{ marginTop: '1rem', fontSize: '0.75rem', color: '#666', textAlign: 'center' }}>
            Default: Password123!
          </p>
        </div>
      </div>
    );
  }

  // Admin Dashboard with Tabs
  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb' }}>
      {/* Header */}
      <div style={{ background: 'white', borderBottom: '1px solid #e5e7eb', position: 'sticky', top: 0, zIndex: 50 }}>
        <div className="container" style={{ padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>🔥 CozyFlame Admin</h1>
            <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: 0 }}>Comprehensive Dashboard</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <a href="/" target="_blank" style={{ padding: '0.5rem 1rem', background: '#10b981', color: 'white', borderRadius: '4px', textDecoration: 'none', fontSize: '0.875rem' }}>
              View Site
            </a>
            <button
              onClick={handleLogout}
              style={{
                padding: '0.5rem 1rem',
                background: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontWeight: '600',
                cursor: 'pointer',
                fontSize: '0.875rem'
              }}
            >
              Logout
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="container" style={{ padding: '0 2rem', display: 'flex', gap: '0.5rem', borderTop: '1px solid #e5e7eb' }}>
          {[
            { id: 'metrics', label: '📊 Metrics', icon: '📊' },
            { id: 'products', label: '📦 Products', icon: '📦' },
            { id: 'orders', label: '🛒 Orders', icon: '🛒' },
            { id: 'coupons', label: '🎟️ Coupons', icon: '🎟️' },
            { id: 'chatbot', label: '💬 Chatbot', icon: '💬' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              style={{
                padding: '0.75rem 1.5rem',
                background: activeTab === tab.id ? '#2563eb' : 'transparent',
                color: activeTab === tab.id ? 'white' : '#6b7280',
                border: 'none',
                borderBottom: activeTab === tab.id ? '3px solid #2563eb' : '3px solid transparent',
                fontWeight: activeTab === tab.id ? '600' : '500',
                cursor: 'pointer',
                fontSize: '0.875rem',
                transition: 'all 0.2s'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="container" style={{ padding: '2rem' }}>
        {activeTab === 'metrics' && (
          <MetricsDashboard />
        )}

        {activeTab === 'products' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>Product Management</h2>
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                style={{
                  padding: '0.75rem 1.5rem',
                  background: '#10b981',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '1rem'
                }}
              >
                {showAddForm ? 'Cancel' : '+ Add Product'}
              </button>
            </div>

            {showAddForm && (
              <div style={{ background: 'white', padding: '2rem', borderRadius: '8px', marginBottom: '2rem', border: '1px solid #e5e7eb' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem' }}>Add New Product</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Title</label>
                    <input
                      type="text"
                      value={newProduct.title}
                      onChange={(e) => setNewProduct({...newProduct, title: e.target.value})}
                      style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Slug</label>
                    <input
                      type="text"
                      value={newProduct.slug}
                      onChange={(e) => setNewProduct({...newProduct, slug: e.target.value})}
                      style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Price (cents)</label>
                    <input
                      type="number"
                      value={newProduct.priceCents}
                      onChange={(e) => setNewProduct({...newProduct, priceCents: parseInt(e.target.value)})}
                      style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Stock</label>
                    <input
                      type="number"
                      value={newProduct.stock}
                      onChange={(e) => setNewProduct({...newProduct, stock: parseInt(e.target.value)})}
                      style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
                    />
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Description</label>
                    <textarea
                      value={newProduct.description}
                      onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                      style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px', minHeight: '100px' }}
                    />
                  </div>
                </div>
                <button
                  onClick={createProduct}
                  style={{
                    marginTop: '1rem',
                    padding: '0.75rem 1.5rem',
                    background: '#2563eb',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Create Product
                </button>
              </div>
            )}

            {productsLoading ? (
              <div style={{ textAlign: 'center', padding: '2rem' }}>Loading products...</div>
            ) : (
              <div style={{ background: 'white', borderRadius: '8px', overflow: 'hidden', border: '1px solid #e5e7eb' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead style={{ background: '#f9fafb' }}>
                    <tr>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', fontSize: '0.875rem' }}>Product</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', fontSize: '0.875rem' }}>Price</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', fontSize: '0.875rem' }}>Stock</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', fontSize: '0.875rem' }}>Status</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', fontSize: '0.875rem' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product, idx) => (
                      <tr key={product.id} style={{ borderTop: '1px solid #e5e7eb' }}>
                        <td style={{ padding: '1rem' }}>
                          <div style={{ fontWeight: '500' }}>{product.title}</div>
                          <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>{product.slug}</div>
                        </td>
                        <td style={{ padding: '1rem' }}>{formatCents(product.priceCents)}</td>
                        <td style={{ padding: '1rem' }}>{product.stock || 0}</td>
                        <td style={{ padding: '1rem' }}>
                          <span style={{
                            padding: '0.25rem 0.75rem',
                            borderRadius: '12px',
                            fontSize: '0.75rem',
                            fontWeight: '600',
                            background: product.isActive ? '#d1fae5' : '#fee2e2',
                            color: product.isActive ? '#065f46' : '#991b1b'
                          }}>
                            {product.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button
                              onClick={() => toggleActive(product.id, product.isActive || false)}
                              style={{
                                padding: '0.25rem 0.75rem',
                                background: '#f3f4f6',
                                border: '1px solid #e5e7eb',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '0.75rem'
                              }}
                            >
                              {product.isActive ? 'Deactivate' : 'Activate'}
                            </button>
                            <button
                              onClick={() => deleteProduct(product.id, product.title)}
                              style={{
                                padding: '0.25rem 0.75rem',
                                background: '#fee2e2',
                                border: '1px solid #fecaca',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '0.75rem',
                                color: '#991b1b'
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'orders' && (
          <div style={{ textAlign: 'center', padding: '4rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>🛒 Orders Management</h2>
            <p style={{ color: '#6b7280' }}>This section will show all orders. Navigate to <a href="/admin/orders" style={{ color: '#2563eb' }}>/admin/orders</a> for the full interface.</p>
          </div>
        )}

        {activeTab === 'coupons' && (
          <div style={{ textAlign: 'center', padding: '4rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>🎟️ Coupons Management</h2>
            <p style={{ color: '#6b7280' }}>This section will show all coupons. Navigate to <a href="/admin/coupons" style={{ color: '#2563eb' }}>/admin/coupons</a> for the full interface.</p>
          </div>
        )}

        {activeTab === 'chatbot' && (
          <div style={{ textAlign: 'center', padding: '4rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>💬 Chatbot Analytics</h2>
            <p style={{ color: '#6b7280' }}>This section will show chatbot logs. Navigate to <a href="/admin/chatbot" style={{ color: '#2563eb' }}>/admin/chatbot</a> for the full interface.</p>
          </div>
        )}
      </div>
    </div>
  );
}
