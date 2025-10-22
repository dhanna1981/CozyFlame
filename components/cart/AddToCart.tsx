"use client"
import React from 'react'
import { useCart } from './cartContext'
import { trackAddToCart } from '../../lib/analytics'

export default function AddToCart({ product }: { product: any }) {
  const { add } = useCart()
  
  const handleAddToCart = () => {
    add({ productId: product.id, slug: product.slug, title: product.title, priceCents: product.priceCents || 995, qty: 1, type: product.type });
    // Track add to cart event
    trackAddToCart({
      id: product.id,
      name: product.title,
      price: product.priceCents || 995
    });
  };
  
  return (
    <div>
      <button onClick={handleAddToCart} style={{background:'#fb923c', color:'#fff', padding:'10px 16px', borderRadius:8, border:'none'}}>Add to cart</button>
    </div>
  )
}
