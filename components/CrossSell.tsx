'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface CrossSellProps {
  currentProductId: string;
}

interface Product {
  id: string;
  slug: string;
  title: string;
  priceCents: number;
  scentNotes?: string;
}

export default function CrossSell({ currentProductId }: CrossSellProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadCrossSells();
  }, [currentProductId]);

  const loadCrossSells = async () => {
    try {
      const res = await fetch(`/api/crosssell?productId=${currentProductId}`);
      const data = await res.json();
      setProducts(data.products || []);
      setMessage(data.message || 'You may also like');
    } catch (err) {
      console.error('Failed to load cross-sells', err);
    }
  };

  if (products.length === 0) {
    return null;
  }

  return (
    <div style={{ marginTop: '3rem', padding: '2rem', background: '#f9fafb', borderRadius: '8px' }}>
      <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem' }}>{message}</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem' }}>
        {products.map(product => (
          <Link
            key={product.id}
            href={`/product/${product.slug}`}
            style={{
              display: 'block',
              background: 'white',
              padding: '1rem',
              borderRadius: '8px',
              textDecoration: 'none',
              color: 'inherit',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ height: '120px', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', borderRadius: '4px', marginBottom: '0.75rem' }}></div>
            <h4 style={{ fontWeight: '600', marginBottom: '0.5rem', fontSize: '1rem' }}>{product.title}</h4>
            {product.scentNotes && (
              <p style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.5rem' }}>{product.scentNotes}</p>
            )}
            <div style={{ fontWeight: '600', color: '#10b981' }}>${(product.priceCents / 100).toFixed(2)}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
