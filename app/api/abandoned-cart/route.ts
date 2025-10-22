import { readJSON, writeJSON } from '../../../lib/jsonstore'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { email, cartItems, totalCents } = body

    if (!email || !cartItems || !Array.isArray(cartItems)) {
      return Response.json({ error: 'Invalid request' }, { status: 400 })
    }

    // Load abandoned carts
    let abandoned = await readJSON('abandoned_carts.json').catch(() => ({ carts: [] }))
    if (!abandoned.carts) abandoned.carts = []

    // Check if cart already exists for this email
    const existingIndex = abandoned.carts.findIndex((c: any) => c.email === email)
    
    const cartData = {
      email,
      cartItems,
      totalCents,
      createdAt: new Date().toISOString(),
      remindersSent: 0,
      recovered: false,
    }

    if (existingIndex >= 0) {
      // Update existing cart
      abandoned.carts[existingIndex] = cartData
    } else {
      // Add new cart
      abandoned.carts.push(cartData)
    }

    await writeJSON('abandoned_carts.json', abandoned)

    return Response.json({ success: true, message: 'Cart saved' })
  } catch (error) {
    console.error('Abandoned cart save error:', error)
    return Response.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function GET() {
  try {
    // Get abandoned carts for admin/processing
    const abandoned = await readJSON('abandoned_carts.json').catch(() => ({ carts: [] }))
    
    // Filter carts that need reminders
    const now = Date.now()
    const needsReminder = (abandoned.carts || []).filter((cart: any) => {
      if (cart.recovered) return false
      
      const createdAt = new Date(cart.createdAt).getTime()
      const hoursSince = (now - createdAt) / (1000 * 60 * 60)
      
      // Send 1hr reminder if not sent yet
      if (hoursSince >= 1 && cart.remindersSent === 0) return true
      
      // Send 24hr reminder if only 1hr reminder sent
      if (hoursSince >= 24 && cart.remindersSent === 1) return true
      
      return false
    })

    return Response.json({ 
      total: (abandoned.carts || []).length,
      needsReminder: needsReminder.length,
      carts: needsReminder 
    })
  } catch (error) {
    console.error('Abandoned cart fetch error:', error)
    return Response.json({ error: 'Server error' }, { status: 500 })
  }
}
