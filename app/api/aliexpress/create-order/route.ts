import { NextRequest, NextResponse } from 'next/server';
import { createOrder } from '../../../../lib/aliexpress';

export async function POST(req: NextRequest) {
  try {
    const { externalId, quantity, recipient } = await req.json();

    if (!externalId || !quantity || !recipient) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const order = createOrder(externalId, quantity, recipient);
    return NextResponse.json(order);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}
