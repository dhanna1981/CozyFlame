import { NextResponse } from 'next/server'
import { searchProducts } from '../../../lib/aliexpress'

export async function GET(req: Request) {
  const url = new URL(req.url)
  const q = url.searchParams.get('q') || 'diffuser'
  const page = Number(url.searchParams.get('page') || '1')
  const limit = Number(url.searchParams.get('limit') || '10')
  const data = await searchProducts(q, page, limit)
  return NextResponse.json(data)
}
