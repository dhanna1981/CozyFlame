'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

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

export default function AdminProducts() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [importMode, setImportMode] = useState<'manual' | 'aliexpress'>('manual');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);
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
    const cookies = document.cookie.split(';').map(c => c.trim());
    const authCookie = cookies.find(c => c.startsWith('admin_session='));
    
    if (!authCookie) {
      router.push('/admin');
      return;
    }

    loadProducts();
  }, [router]);

  const loadProducts = async () => {
    try {
      const res = await fetch('/api/admin/products');
      const data = await res.json();
      setProducts(data.products || []);
    } catch (err) {
      console.error('Failed to load products', err);
    } finally {
      setLoading(false);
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

  const startEdit = (product: Product) => {
    setEditingProduct({ ...product });
    setShowAddForm(false);
  };

  const cancelEdit = () => {
    setEditingProduct(null);
  };

  const searchAliExpress = async () => {
    if (!searchQuery.trim()) return;
    setSearching(true);
    try {
      const res = await fetch(`/api/aliexpress?q=${encodeURIComponent(searchQuery)}&limit=10`);
      const data = await res.json();
      setSearchResults(data.results || []);
    } catch (err) {
      alert('Failed to search AliExpress');
    } finally {
      setSearching(false);
    }
  };

  const importFromAliExpress = async (item: any) => {
    const imported = {
      title: item.title,
      slug: item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      type: 'OIL',
      priceCents: Math.round(parseFloat(item.price) * 100),
      description: item.title,
      scentNotes: 'Imported from AliExpress',
      volumeMl: 10,
      stock: item.inventory || 50,
      imageUrl: item.images && item.images[0] ? item.images[0] : ''
    };

    setNewProduct(imported);
    setImportMode('manual');
    setSearchResults([]);
    setSearchQuery('');
  };

  const formatCents = (cents: number) => `$${(cents / 100).toFixed(2)}`;

  if (loading) {
    return <div className="container py-20">Loading...</div>;
  }

  return (
    <div className="container py-20">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Products Management</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link href="/admin/orders" style={{ padding: '0.5rem 1rem', background: '#6366f1', color: 'white', borderRadius: '4px', textDecoration: 'none' }}>
            Orders
          </Link>
          <Link href="/admin/coupons" style={{ padding: '0.5rem 1rem', background: '#6366f1', color: 'white', borderRadius: '4px', textDecoration: 'none' }}>
            Coupons
          </Link>
        </div>
      </div>

      <button
        onClick={() => setShowAddForm(!showAddForm)}
        style={{
          marginBottom: '1rem',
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

      {editingProduct && (
        <div style={{ background: '#fef3c7', padding: '2rem', borderRadius: '8px', marginBottom: '2rem', border: '2px solid #f59e0b' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#92400e' }}>Edit Product</h3>
            <button
              onClick={cancelEdit}
              style={{
                padding: '0.5rem 1rem',
                background: '#6b7280',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Title *</label>
              <input
                type="text"
                value={editingProduct.title}
                onChange={(e) => setEditingProduct({ ...editingProduct, title: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '4px'
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Slug *</label>
              <input
                type="text"
                value={editingProduct.slug}
                onChange={(e) => setEditingProduct({ ...editingProduct, slug: e.target.value })}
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
                value={editingProduct.type}
                onChange={(e) => setEditingProduct({ ...editingProduct, type: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '4px'
                }}
              >
                <option value="OIL">Essential Oil</option>
                <option value="DIFFUSER">Diffuser</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Price (cents)</label>
              <input
                type="number"
                value={editingProduct.priceCents}
                onChange={(e) => setEditingProduct({ ...editingProduct, priceCents: parseInt(e.target.value) || 0 })}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '4px'
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Stock</label>
              <input
                type="number"
                value={editingProduct.stock || 0}
                onChange={(e) => setEditingProduct({ ...editingProduct, stock: parseInt(e.target.value) || 0 })}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '4px'
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Volume (ml)</label>
              <input
                type="number"
                value={editingProduct.volumeMl || 0}
                onChange={(e) => setEditingProduct({ ...editingProduct, volumeMl: parseInt(e.target.value) || 0 })}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '4px'
                }}
              />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Description</label>
              <textarea
                value={editingProduct.description}
                onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                rows={2}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '4px',
                  fontFamily: 'inherit'
                }}
              />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Image URL</label>
              <input
                type="text"
                value={editingProduct.imageUrl || ''}
                onChange={(e) => setEditingProduct({ ...editingProduct, imageUrl: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '4px'
                }}
                placeholder="https://..."
              />
              {editingProduct.imageUrl && (
                <img src={editingProduct.imageUrl} alt="Preview" style={{ marginTop: '0.5rem', maxWidth: '200px', maxHeight: '200px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #e5e7eb' }} />
              )}
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Scent Notes</label>
              <input
                type="text"
                value={editingProduct.scentNotes || ''}
                onChange={(e) => setEditingProduct({ ...editingProduct, scentNotes: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '4px'
                }}
                placeholder="e.g., Floral, soothing"
              />
            </div>
          </div>
          <button
            onClick={updateProduct}
            style={{
              marginTop: '1.5rem',
              padding: '0.75rem 2rem',
              background: '#f59e0b',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            Update Product
          </button>
        </div>
      )}

      {showAddForm && (
        <div style={{ background: '#f9fafb', padding: '2rem', borderRadius: '8px', marginBottom: '2rem', border: '1px solid #e5e7eb' }}>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', borderBottom: '2px solid #e5e7eb', paddingBottom: '0.5rem' }}>
            <button
              onClick={() => setImportMode('manual')}
              style={{
                padding: '0.5rem 1rem',
                background: importMode === 'manual' ? '#2563eb' : 'transparent',
                color: importMode === 'manual' ? 'white' : '#374151',
                border: 'none',
                borderRadius: '4px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Manual Entry
            </button>
            <button
              onClick={() => setImportMode('aliexpress')}
              style={{
                padding: '0.5rem 1rem',
                background: importMode === 'aliexpress' ? '#2563eb' : 'transparent',
                color: importMode === 'aliexpress' ? 'white' : '#374151',
                border: 'none',
                borderRadius: '4px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Import from AliExpress
            </button>
          </div>

          {importMode === 'aliexpress' ? (
            <div>
              <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>Search AliExpress</h3>
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && searchAliExpress()}
                  placeholder="Search for essential oils, diffusers..."
                  style={{
                    flex: 1,
                    padding: '0.75rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '4px',
                    fontSize: '1rem'
                  }}
                />
                <button
                  onClick={searchAliExpress}
                  disabled={searching}
                  style={{
                    padding: '0.75rem 1.5rem',
                    background: '#2563eb',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    fontWeight: '600',
                    cursor: searching ? 'not-allowed' : 'pointer',
                    opacity: searching ? 0.7 : 1
                  }}
                >
                  {searching ? 'Searching...' : 'Search'}
                </button>
              </div>

              {searchResults.length > 0 && (
                <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.75rem' }}>Results:</h4>
                  {searchResults.map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        background: 'white',
                        padding: '1rem',
                        borderRadius: '4px',
                        marginBottom: '0.5rem',
                        display: 'flex',
                        gap: '1rem',
                        alignItems: 'center',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                      }}
                    >
                      {item.images && item.images[0] && (
                        <img
                          src={item.images[0]}
                          alt={item.title}
                          style={{
                            width: '80px',
                            height: '80px',
                            objectFit: 'cover',
                            borderRadius: '4px',
                            border: '1px solid #e5e7eb'
                          }}
                        />
                      )}
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>{item.title}</div>
                        <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                          ${item.price} • Stock: {item.inventory}
                        </div>
                      </div>
                      <button
                        onClick={() => importFromAliExpress(item)}
                        style={{
                          padding: '0.5rem 1rem',
                          background: '#10b981',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          fontWeight: '600',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap'
                        }}
                      >
                        Import
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div>
              <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>Create New Product</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Title *</label>
                  <input
                    type="text"
                    value={newProduct.title}
                    onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      border: '1px solid #d1d5db',
                      borderRadius: '4px'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Slug *</label>
                  <input
                    type="text"
                    value={newProduct.slug}
                    onChange={(e) => setNewProduct({ ...newProduct, slug: e.target.value })}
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
                    value={newProduct.type}
                    onChange={(e) => setNewProduct({ ...newProduct, type: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      border: '1px solid #d1d5db',
                      borderRadius: '4px'
                    }}
                  >
                    <option value="OIL">Essential Oil</option>
                    <option value="DIFFUSER">Diffuser</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Price (cents)</label>
                  <input
                    type="number"
                    value={newProduct.priceCents}
                    onChange={(e) => setNewProduct({ ...newProduct, priceCents: parseInt(e.target.value) || 0 })}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      border: '1px solid #d1d5db',
                      borderRadius: '4px'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Stock</label>
                  <input
                    type="number"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({ ...newProduct, stock: parseInt(e.target.value) || 0 })}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      border: '1px solid #d1d5db',
                      borderRadius: '4px'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Volume (ml)</label>
                  <input
                    type="number"
                    value={newProduct.volumeMl}
                    onChange={(e) => setNewProduct({ ...newProduct, volumeMl: parseInt(e.target.value) || 0 })}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      border: '1px solid #d1d5db',
                      borderRadius: '4px'
                    }}
                  />
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Description</label>
                  <textarea
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                    rows={2}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      border: '1px solid #d1d5db',
                      borderRadius: '4px',
                      fontFamily: 'inherit'
                    }}
                  />
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Image URL</label>
                  <input
                    type="text"
                    value={newProduct.imageUrl}
                    onChange={(e) => setNewProduct({ ...newProduct, imageUrl: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      border: '1px solid #d1d5db',
                      borderRadius: '4px'
                    }}
                    placeholder="https://..."
                  />
                  {newProduct.imageUrl && (
                    <img src={newProduct.imageUrl} alt="Preview" style={{ marginTop: '0.5rem', maxWidth: '200px', maxHeight: '200px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #e5e7eb' }} />
                  )}
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Scent Notes</label>
                  <input
                    type="text"
                    value={newProduct.scentNotes}
                    onChange={(e) => setNewProduct({ ...newProduct, scentNotes: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      border: '1px solid #d1d5db',
                      borderRadius: '4px'
                    }}
                    placeholder="e.g., Floral, soothing"
                  />
                </div>
              </div>
              <button
                onClick={createProduct}
                style={{
                  marginTop: '1.5rem',
                  padding: '0.75rem 2rem',
                  background: '#10b981',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '1rem'
                }}
              >
                Create Product
              </button>
            </div>
          )}
        </div>
      )}

      <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f3f4f6', borderBottom: '2px solid #e5e7eb' }}>
              <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>ID</th>
              <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Title</th>
              <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Type</th>
              <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Price</th>
              <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Stock</th>
              <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Status</th>
              <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                <td style={{ padding: '1rem', fontFamily: 'monospace', fontSize: '0.875rem' }}>
                  {product.id}
                </td>
                <td style={{ padding: '1rem', fontWeight: '500' }}>{product.title}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{
                    padding: '0.25rem 0.5rem',
                    background: product.type === 'DIFFUSER' ? '#dbeafe' : '#fef3c7',
                    color: product.type === 'DIFFUSER' ? '#1e40af' : '#92400e',
                    borderRadius: '4px',
                    fontSize: '0.75rem',
                    fontWeight: '600'
                  }}>
                    {product.type}
                  </span>
                </td>
                <td style={{ padding: '1rem', fontWeight: '600' }}>{formatCents(product.priceCents)}</td>
                <td style={{ padding: '1rem' }}>{product.stock ?? '—'}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    background: product.isActive !== false ? '#d1fae5' : '#fee',
                    color: product.isActive !== false ? '#065f46' : '#991b1b'
                  }}>
                    {product.isActive !== false ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      onClick={() => startEdit(product)}
                      style={{
                        padding: '0.375rem 0.75rem',
                        background: '#059669',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '0.875rem',
                        cursor: 'pointer'
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => toggleActive(product.id, product.isActive !== false)}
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
                    <button
                      onClick={() => deleteProduct(product.id, product.title)}
                      style={{
                        padding: '0.375rem 0.75rem',
                        background: '#dc2626',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '0.875rem',
                        cursor: 'pointer'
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

      <p style={{ marginTop: '1rem', color: '#6b7280', fontSize: '0.875rem' }}>
        Total: {products.length} product{products.length !== 1 ? 's' : ''}
      </p>
    </div>
  );
}
