import { NextResponse } from 'next/server'
import { readJSON, writeJSON } from '../../../../lib/jsonstore'
import { v4 as uuidv4 } from 'uuid'

export async function POST(req: Request) {
  const body = await req.json()
  const { cartItems, totalCents, method } = body

  try {
    const db = await readJSON('chatbot_payment_intents.json')
    const id = uuidv4()
    const record = { id, amountCents: totalCents, method: method || 'chatgpt_merchant', status: 'pending', createdAt: new Date().toISOString() }
    db.push(record)
    await writeJSON('chatbot_payment_intents.json', db)

    const paymentUrl = `${process.env.CHATGPT_MERCHANTS_API_BASE || 'https://placeholder.chatgpt.merchants'}/checkout/${id}`
    return NextResponse.json({ payment_url: paymentUrl, id })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || String(err) }, { status: 500 })
  }
}
