"use client"
import React from 'react'
import { useCart } from './cartContext'

export default function MiniCart() {
  const { items, remove, totalCents } = useCart()
  return (
    <div style={{position:'fixed', right:20, bottom:20, width:320, background:'#fff', boxShadow:'0 10px 30px rgba(0,0,0,0.12)', borderRadius:8, padding:12, zIndex:60}}>
      <h3 style={{margin:0}}>Your Cart</h3>
      <div style={{maxHeight:220, overflow:'auto', marginTop:8}}>
        {items.length === 0 ? <div style={{padding:8}}>Cart is empty</div> : items.map(it => (
          <div key={it.slug} style={{display:'flex', justifyContent:'space-between', padding:8, borderBottom:'1px solid #eee'}}>
            <div>
              <div style={{fontWeight:600}}>{it.title}</div>
              <div style={{fontSize:12, color:'#666'}}>x{it.qty} • ${(it.priceCents/100).toFixed(2)}</div>
            </div>
            <div>
              <button onClick={()=>remove(it.slug)} style={{background:'#f3f4f6', border:'none', padding:'6px', borderRadius:6}}>Remove</button>
            </div>
          </div>
        ))}
      </div>
      <div style={{display:'flex', justifyContent:'space-between', marginTop:8, fontWeight:700}}>
        <div>Total</div>
        <div>${(totalCents/100).toFixed(2)}</div>
      </div>
      <div style={{marginTop:10, display:'flex', gap:8}}>
        <a href="/checkout" style={{flex:1, background:'#10b981', color:'#fff', padding:8, textAlign:'center', borderRadius:6}}>Checkout</a>
      </div>
    </div>
  )
}
