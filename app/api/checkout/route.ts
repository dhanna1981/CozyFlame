import { NextResponse } from 'next/server'
import { readJSON, writeJSON } from '../../../lib/jsonstore'
import { v4 as uuidv4 } from 'uuid'
import Stripe from 'stripe'

const stripe = process.env.STRIPE_SECRET_KEY 
  ? new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2025-09-30.clover' })
  : null

export async function POST(req: Request) {
  const body = await req.json()
  const { action } = body

  if (action === 'validate_coupon') {
    const { code, totalCents, items } = body
    const seed = await readJSON('seed.json')
    const coupons = seed.coupons || []
    const coupon = coupons.find((c: any) => c.code === code && c.active)
    if (!coupon) {
      return NextResponse.json({ valid: false, error: 'Invalid or inactive coupon' })
    }

    let discountCents = 0
    if (coupon.type === 'PERCENT') {
      discountCents = Math.floor(totalCents * coupon.value / 100)
    } else if (coupon.type === 'FIXED') {
      discountCents = coupon.value
    } else if (coupon.type === 'B2G1' || coupon.type === 'B2G1FREE') {
      // Buy 2 Get 1 Free logic: Find sets of 3 items, discount the cheapest in each set
      if (items && items.length >= 3) {
        // Expand items array to individual items (respecting qty)
        const expandedItems = []
        for (const item of items) {
          for (let i = 0; i < item.qty; i++) {
            expandedItems.push({ ...item, qty: 1 })
          }
        }

        // Sort by price ascending
        expandedItems.sort((a, b) => a.priceCents - b.priceCents)

        // Calculate discount for every set of 3 items (cheapest is free)
        const setsOf3 = Math.floor(expandedItems.length / 3)
        for (let i = 0; i < setsOf3; i++) {
          discountCents += expandedItems[i * 3].priceCents
        }
      }
    }
    return NextResponse.json({ valid: true, discountCents, couponType: coupon.type })
  }

  if (action === 'create_order') {
    const { email, shippingAddress, items, totalCents, coupon, discountCents, paymentMethod } = body
    const orderId = uuidv4()
    const finalTotal = totalCents - (discountCents || 0)

    // Create Stripe PaymentIntent (if Stripe is configured)
    let paymentIntentId = null;
    if (stripe && finalTotal > 0) {
      try {
        const paymentIntent = await stripe.paymentIntents.create({
          amount: finalTotal,
          currency: 'usd',
          metadata: { orderId, email },
          description: `Order ${orderId}`,
          receipt_email: email
        });
        paymentIntentId = paymentIntent.id;
      } catch (err) {
        console.error('Stripe PaymentIntent creation failed:', err);
        // Continue without Stripe in test mode
      }
    }

    const order = {
      id: orderId,
      email,
      shippingAddress,
      items,
      subtotalCents: totalCents,
      discountCents: discountCents || 0,
      totalCents: finalTotal,
      coupon: coupon || null,
      paymentMethod: paymentMethod || 'unknown',
      paymentIntentId,
      status: 'PAID',
      createdAt: new Date().toISOString()
    }

    const orders = await readJSON('orders.json')
    orders.push(order)
    await writeJSON('orders.json', orders)

    // Send order confirmation email (mock)
    try {
      const { sendOrderConfirmation } = await import('../../../lib/email')
      await sendOrderConfirmation(orderId, email, finalTotal)
    } catch (err) {
      console.error('Failed to send email', err)
    }

    return NextResponse.json({ orderId, success: true, paymentIntentId })
  }

  return NextResponse.json({ error: 'Unknown action' }, { status: 400 })
}
