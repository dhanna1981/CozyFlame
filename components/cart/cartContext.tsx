"use client"
import React, { createContext, useContext, useEffect, useState } from 'react'

type CartItem = { productId: string; slug: string; title: string; priceCents: number; qty: number; type?: string }

type CartContextShape = {
  items: CartItem[]
  add: (item: CartItem) => void
  remove: (slug: string) => void
  clear: () => void
  totalCents: number
}

const CartContext = createContext<CartContextShape | undefined>(undefined)

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem('cf_cart')
      if (raw) setItems(JSON.parse(raw))
    } catch (e) {}
  }, [])

  useEffect(() => {
    try { localStorage.setItem('cf_cart', JSON.stringify(items)) } catch (e) {}
  }, [items])

  function add(item: CartItem) {
    setItems(prev => {
      const found = prev.find(p => p.slug === item.slug)
      if (found) return prev.map(p => p.slug === item.slug ? { ...p, qty: p.qty + item.qty } : p)
      return [...prev, item]
    })
  }

  function remove(slug: string) {
    setItems(prev => prev.filter(p => p.slug !== slug))
  }

  function clear() { setItems([]) }

  // Calculate totals with bundle rule: Any 3 Oils = $24.95 (2495 cents)
  const oilItems = items.filter(i => i.type === 'OIL')
  const nonOilTotal = items.filter(i => i.type !== 'OIL').reduce((s, it) => s + it.priceCents * it.qty, 0)
  const oilQty = oilItems.reduce((s, it) => s + it.qty, 0)
  let oilTotal = oilItems.reduce((s, it) => s + it.priceCents * it.qty, 0)
  if (oilQty >= 3) {
    const sets = Math.floor(oilQty / 3)
    // each set price is 2495 cents
    const setPrice = 2495
    // remove price of first 3*sets oils from oilTotal and add sets*setPrice
    // To keep deterministic, assume we apply to lowest-priced oils first
    const expanded: number[] = []
    oilItems.forEach(i => { for (let k=0;k<i.qty;k++) expanded.push(i.priceCents) })
    expanded.sort((a,b)=>a-b)
    const removed = expanded.splice(0, sets*3).reduce((s,a)=>s+a,0)
    oilTotal = expanded.reduce((s,a)=>s+a,0) + sets*setPrice
  }

  const totalCents = nonOilTotal + oilTotal

  return (
    <CartContext.Provider value={{ items, add, remove, clear, totalCents }}>{children}</CartContext.Provider>
  )
}
