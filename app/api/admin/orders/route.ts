import { NextRequest, NextResponse } from 'next/server';
import { readJSON } from '../../../../lib/jsonstore';

export async function GET(req: NextRequest) {
  try {
    // Simple auth check - in production use proper JWT validation
    const cookie = req.cookies.get('admin_session');
    if (!cookie) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const orders = await readJSON('orders.json') as any[];
    
    return NextResponse.json({ orders: orders || [] });
  } catch (error) {
    return NextResponse.json({ orders: [] });
  }
}
