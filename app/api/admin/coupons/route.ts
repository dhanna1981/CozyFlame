import { NextRequest, NextResponse } from 'next/server';
import { readJSON, writeJSON } from '../../../../lib/jsonstore';

export async function GET(req: NextRequest) {
  try {
    const cookie = req.cookies.get('admin_session');
    if (!cookie) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const seed = await readJSON('seed.json') as any;
    
    return NextResponse.json({ coupons: seed.coupons || [] });
  } catch (error) {
    return NextResponse.json({ coupons: [] });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const cookie = req.cookies.get('admin_session');
    if (!cookie) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { code, active } = await req.json();
    const seed = await readJSON('seed.json') as any;
    
    const couponIndex = seed.coupons.findIndex((c: any) => c.code === code);
    if (couponIndex === -1) {
      return NextResponse.json({ error: 'Coupon not found' }, { status: 404 });
    }

    seed.coupons[couponIndex].active = active;
    await writeJSON('seed.json', seed);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update coupon' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const cookie = req.cookies.get('admin_session');
    if (!cookie) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { code, type, value, active } = await req.json();
    const seed = await readJSON('seed.json') as any;
    
    // Check if coupon already exists
    if (seed.coupons.some((c: any) => c.code === code)) {
      return NextResponse.json({ error: 'Coupon code already exists' }, { status: 400 });
    }

    seed.coupons.push({ code, type, value, active });
    await writeJSON('seed.json', seed);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add coupon' }, { status: 500 });
  }
}
