'use client';
import Link from 'next/link';
import { useState } from 'react';
import dynamic from 'next/dynamic';

const AddToCart = dynamic(() => import('./cart/AddToCart'), { ssr: false });

interface OilCardProps {
  oil: {
    id: string;
    slug: string;
    title: string;
    scentNotes?: string;
    priceCents: number;
    imageUrl?: string;
    type: string;
  };
}

export default function OilCard({ oil }: OilCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link 
      href={`/product/${oil.slug}`}
      style={{ 
        background: 'white', 
        borderRadius: '8px', 
        boxShadow: isHovered ? '0 8px 16px rgba(0,0,0,0.15)' : '0 2px 8px rgba(0,0,0,0.1)', 
        overflow: 'hidden',
        textDecoration: 'none',
        color: 'inherit',
        transition: 'transform 0.2s, box-shadow 0.2s',
        display: 'block',
        transform: isHovered ? 'translateY(-4px)' : 'translateY(0)'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {oil.imageUrl ? (
        <img src={oil.imageUrl} alt={oil.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
      ) : (
        <div style={{ height: '200px', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}></div>
      )}
      <div style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>{oil.title}</h3>
        <p style={{ color: '#6b7280', marginBottom: '1rem', fontSize: '0.875rem' }}>{oil.scentNotes}</p>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#10b981' }}>${(oil.priceCents / 100).toFixed(2)}</div>
        <div 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          style={{ marginTop: '1rem' }}
        >
          <AddToCart product={oil} />
        </div>
      </div>
    </Link>
  );
}
