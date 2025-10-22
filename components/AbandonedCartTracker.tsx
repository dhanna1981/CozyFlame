'use client'

import { useEffect } from 'react'
import { useCart } from './cart/cartContext'

export default function AbandonedCartTracker() {
  const { items } = useCart()

  useEffect(() => {
    if (items.length === 0) return

    // Track cart with email if user has subscribed (check localStorage)
    const subscriberEmail = localStorage.getItem('cozyflame_email')
    if (!subscriberEmail) return

    const totalCents = items.reduce((sum: number, item: any) => sum + item.priceCents * item.qty, 0)

    // Debounce to avoid excessive API calls
    const timeoutId = setTimeout(() => {
      fetch('/api/abandoned-cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: subscriberEmail,
          cartItems: items.map((item: any) => ({
            id: item.productId,
            name: item.title,
            price: item.priceCents,
            quantity: item.qty,
          })),
          totalCents,
        }),
      }).catch(err => console.error('Cart tracking error:', err))
    }, 3000)

    return () => clearTimeout(timeoutId)
  }, [items])

  return null // Invisible tracker
}
