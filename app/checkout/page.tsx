"use client"
import React, { useState, useEffect } from 'react'
import { useCart } from '../../components/cart/cartContext'
import { useRouter } from 'next/navigation'
import { trackBeginCheckout, trackPurchase } from '../../lib/analytics'

export default function CheckoutPage() {
  const { items, totalCents, clear } = useCart()
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [zip, setZip] = useState('')
  const [coupon, setCoupon] = useState('')
  const [discount, setDiscount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Track begin_checkout when page loads with items
  useEffect(() => {
    if (items.length > 0) {
      trackBeginCheckout(totalCents, items);
    }
  }, []); // Only fire once on mount

  async function applyCoupon() {
    if (!coupon) return
    setError('')
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'validate_coupon', code: coupon, totalCents, items })
      })
      const data = await res.json()
      if (data.valid) {
        setDiscount(data.discountCents || 0)
      } else {
        setError(data.error || 'Invalid coupon')
      }
    } catch (e: any) {
      setError(e.message || String(e))
    }
  }

  async function checkout(method: string) {
    if (!email || !address) {
      setError('Please fill email and shipping address')
      return
    }
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'create_order',
          email,
          shippingAddress: { address, city, zip },
          items,
          totalCents,
          coupon,
          discountCents: discount,
          paymentMethod: method
        })
      })
      const data = await res.json()
      if (data.orderId) {
        // Track purchase conversion
        trackPurchase({
          orderId: data.orderId,
          email,
          totalCents: finalTotal,
          items,
          coupon
        });
        clear()
        router.push(`/thank-you?orderId=${data.orderId}`)
      } else {
        setError(data.error || 'Checkout failed')
      }
    } catch (e: any) {
      setError(e.message || String(e))
    } finally {
      setLoading(false)
    }
  }

  const finalTotal = totalCents - discount

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold">Checkout</h1>
      
      <div className="mt-6">
        <h2 className="font-semibold">Your Cart</h2>
        {items.length === 0 ? <div className="mt-2">Cart is empty</div> : items.map(it => (
          <div key={it.slug} style={{display:'flex', justifyContent:'space-between', padding:8, borderBottom:'1px solid #eee'}}>
            <div>{it.title} x{it.qty}</div>
            <div>${(it.priceCents * it.qty / 100).toFixed(2)}</div>
          </div>
        ))}
        <div style={{display:'flex', justifyContent:'space-between', marginTop:10, fontWeight:700}}>
          <div>Subtotal</div>
          <div>${(totalCents/100).toFixed(2)}</div>
        </div>
        {discount > 0 && <div style={{display:'flex', justifyContent:'space-between', marginTop:4, color:'#10b981'}}>
          <div>Discount</div>
          <div>-${(discount/100).toFixed(2)}</div>
        </div>}
        <div style={{display:'flex', justifyContent:'space-between', marginTop:8, fontSize:20, fontWeight:700}}>
          <div>Total</div>
          <div>${(finalTotal/100).toFixed(2)}</div>
        </div>
      </div>

      <div className="mt-6">
        <label className="block">Coupon Code</label>
        <div style={{display:'flex', gap:8, marginTop:8}}>
          <input value={coupon} onChange={e=>setCoupon(e.target.value)} style={{flex:1, border:'1px solid #ddd', padding:8, borderRadius:6}} placeholder="HOLIDAY10" />
          <button onClick={applyCoupon} style={{background:'#3b82f6', color:'#fff', padding:'8px 16px', borderRadius:6, border:'none'}}>Apply</button>
        </div>
      </div>

      <div className="mt-6">
        <h2 className="font-semibold">Shipping Info</h2>
        <div style={{marginTop:8}}>
          <label className="block">Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%', border:'1px solid #ddd', padding:8, borderRadius:6, marginTop:4}} />
        </div>
        <div style={{marginTop:8}}>
          <label className="block">Address</label>
          <input value={address} onChange={e=>setAddress(e.target.value)} style={{width:'100%', border:'1px solid #ddd', padding:8, borderRadius:6, marginTop:4}} />
        </div>
        <div style={{display:'flex', gap:8, marginTop:8}}>
          <div style={{flex:1}}>
            <label className="block">City</label>
            <input value={city} onChange={e=>setCity(e.target.value)} style={{width:'100%', border:'1px solid #ddd', padding:8, borderRadius:6, marginTop:4}} />
          </div>
          <div style={{flex:1}}>
            <label className="block">ZIP</label>
            <input value={zip} onChange={e=>setZip(e.target.value)} style={{width:'100%', border:'1px solid #ddd', padding:8, borderRadius:6, marginTop:4}} />
          </div>
        </div>
      </div>

      {error && <div style={{marginTop:10, padding:10, background:'#fee', color:'#c00', borderRadius:6}}>{error}</div>}

      <div className="mt-6" style={{display:'flex', gap:12}}>
        <button onClick={()=>checkout('stripe')} disabled={loading} style={{flex:1, background:'#10b981', color:'#fff', padding:12, borderRadius:6, border:'none', fontWeight:600}}>
          {loading ? 'Processing...' : 'Pay with Stripe (Mock)'}
        </button>
        <button onClick={()=>checkout('paypal')} disabled={loading} style={{flex:1, background:'#0070ba', color:'#fff', padding:12, borderRadius:6, border:'none', fontWeight:600}}>
          {loading ? 'Processing...' : 'Pay with PayPal (Mock)'}
        </button>
      </div>
    </div>
  )
}
