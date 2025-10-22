'use client';
import { useEffect } from 'react';
import { trackViewItem } from '../lib/analytics';

export default function ProductViewTracker({ product }: { product: any }) {
  useEffect(() => {
    if (product) {
      trackViewItem({
        id: product.id,
        name: product.title,
        price: product.priceCents,
        category: product.type
      });
    }
  }, [product]);

  return null; // This component doesn't render anything
}
