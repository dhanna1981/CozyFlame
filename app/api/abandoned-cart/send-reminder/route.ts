import { readJSON, writeJSON } from '../../../../lib/jsonstore'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { email, reminderType } = body // reminderType: '1hr' or '24hr'

    if (!email || !reminderType) {
      return Response.json({ error: 'Invalid request' }, { status: 400 })
    }

    // Load abandoned carts
    const abandoned = await readJSON('abandoned_carts.json').catch(() => ({ carts: [] }))
    
    // Find cart
    const cart = (abandoned.carts || []).find((c: any) => c.email === email)
    if (!cart) {
      return Response.json({ error: 'Cart not found' }, { status: 404 })
    }

    // Generate a special recovery coupon (15% off for urgency)
    const recoveryCode = `COMEBACK${Math.random().toString(36).substring(2, 8).toUpperCase()}`
    
    // Mock email send (in production, use SendGrid/Mailgun/Resend)
    const emailTemplate = reminderType === '1hr' 
      ? generateOneHourEmail(cart, recoveryCode)
      : generateTwentyFourHourEmail(cart, recoveryCode)

    console.log(`📧 ABANDONED CART EMAIL (${reminderType}):`, {
      to: email,
      subject: emailTemplate.subject,
      coupon: recoveryCode,
      cartTotal: `$${(cart.totalCents / 100).toFixed(2)}`,
    })

    // Update reminder count
    cart.remindersSent = reminderType === '1hr' ? 1 : 2
    cart.lastReminderAt = new Date().toISOString()
    cart.recoveryCoupon = recoveryCode

    await writeJSON('abandoned_carts.json', abandoned)

    // Save coupon to seed.json for validation
    const seed = await readJSON('seed.json')
    if (!seed.coupons) seed.coupons = []
    
    seed.coupons.push({
      code: recoveryCode,
      type: 'PERCENT',
      value: 15,
      description: 'Abandoned cart recovery - 15% off',
      expiresAt: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(), // 48hr expiry
      maxUses: 1,
      currentUses: 0,
    })
    
    await writeJSON('seed.json', seed)

    return Response.json({ 
      success: true, 
      message: 'Reminder sent',
      coupon: recoveryCode,
      email: emailTemplate 
    })
  } catch (error) {
    console.error('Send reminder error:', error)
    return Response.json({ error: 'Server error' }, { status: 500 })
  }
}

function generateOneHourEmail(cart: any, coupon: string) {
  return {
    subject: '🔥 You left something cozy behind...',
    html: `
      <h2>Still thinking about your CozyFlame order?</h2>
      <p>We noticed you didn't complete your purchase. Your items are waiting:</p>
      <ul>
        ${cart.cartItems.map((item: any) => `<li>${item.name} - $${(item.price / 100).toFixed(2)}</li>`).join('')}
      </ul>
      <p><strong>Total: $${(cart.totalCents / 100).toFixed(2)}</strong></p>
      <p>🎁 <strong>Special offer just for you: ${coupon}</strong></p>
      <p>Use code <strong>${coupon}</strong> for 15% off your order (valid for 48 hours)</p>
      <a href="https://cozyflame.com/checkout?recover=${coupon}" style="background: #10b981; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; display: inline-block; margin: 16px 0;">Complete Your Order</a>
    `,
  }
}

function generateTwentyFourHourEmail(cart: any, coupon: string) {
  return {
    subject: '⏰ Last chance: Your 15% off expires soon!',
    html: `
      <h2>Your CozyFlame bundle is still waiting...</h2>
      <p><strong>This is your last reminder!</strong></p>
      <p>Your exclusive 15% discount expires in 24 hours:</p>
      <p style="font-size: 24px; color: #10b981; font-weight: bold;">${coupon}</p>
      <p>Cart items (${cart.cartItems.length}):</p>
      <ul>
        ${cart.cartItems.map((item: any) => `<li>${item.name} - $${(item.price / 100).toFixed(2)}</li>`).join('')}
      </ul>
      <p><strong>Total: $${(cart.totalCents / 100).toFixed(2)}</strong></p>
      <p><strong>With 15% off: $${((cart.totalCents * 0.85) / 100).toFixed(2)}</strong> (Save $${((cart.totalCents * 0.15) / 100).toFixed(2)}!)</p>
      <a href="https://cozyflame.com/checkout?recover=${coupon}" style="background: #ef4444; color: white; padding: 16px 32px; text-decoration: none; border-radius: 8px; display: inline-block; margin: 16px 0; font-size: 18px;">Claim Your Discount Now</a>
      <p style="font-size: 12px; color: #666;">This offer expires in 24 hours. Don't miss out on creating your perfect cozy space!</p>
    `,
  }
}
