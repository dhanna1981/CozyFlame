import { NextResponse } from 'next/server'
import { readJSON, writeJSON } from '../../../../lib/jsonstore'

export async function POST(req: Request) {
  const body = await req.json()
  const { message, sessionId } = body

  // store the incoming message in logs
  try {
    const logs = await readJSON('chatbot_logs.json')
    logs.push({ id: Date.now(), sessionId: sessionId || null, role: 'user', content: message, createdAt: new Date().toISOString() })
    await writeJSON('chatbot_logs.json', logs)
  } catch (e) {
    // ignore
  }

  // If OPENAI key is present attempt to proxy, else return canned reply
  if (process.env.OPENAI_API_KEY) {
    try {
      // dynamic import so package is optional
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const { OpenAI } = require('openai')
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
      const resp = await openai.responses.create({ model: 'gpt-4o-mini', input: `You are Cozy, a warm holiday sales assistant. ${message}` })
      const text = resp.output?.[0]?.content?.[0]?.text || resp.output_text || 'Sorry, I could not respond.'
      const logs = await readJSON('chatbot_logs.json')
      logs.push({ id: Date.now() + 1, sessionId: sessionId || null, role: 'assistant', content: text, createdAt: new Date().toISOString() })
      await writeJSON('chatbot_logs.json', logs)
      return NextResponse.json({ reply: text })
    } catch (err: any) {
      console.error('OpenAI error', err && err.message ? err.message : err)
    }
  }

  // canned fallback
  const canned = `Hi — I'm Cozy. I can recommend our best oils like Lavender Calm, Holiday Blend, or build a 3-for-$24.95 bundle. Would you like me to create a checkout link?`
  try {
    const logs = await readJSON('chatbot_logs.json')
    logs.push({ id: Date.now() + 2, sessionId: sessionId || null, role: 'assistant', content: canned, createdAt: new Date().toISOString() })
    await writeJSON('chatbot_logs.json', logs)
  } catch (e) {}
  return NextResponse.json({ reply: canned })
}
