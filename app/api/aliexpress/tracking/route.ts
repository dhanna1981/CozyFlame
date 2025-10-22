import { NextRequest, NextResponse } from 'next/server';
import { getTracking } from '../../../../lib/aliexpress';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const vendorOrderId = searchParams.get('vendorOrderId');

    if (!vendorOrderId) {
      return NextResponse.json({ error: 'vendorOrderId required' }, { status: 400 });
    }

    const tracking = getTracking(vendorOrderId);
    return NextResponse.json(tracking);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch tracking' }, { status: 500 });
  }
}
