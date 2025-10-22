import { NextResponse } from 'next/server';
import { readFileSync, existsSync } from 'fs';
import path from 'path';

const newsletterPath = path.resolve(process.cwd(), 'data', 'newsletter.json');
const seedPath = path.resolve(process.cwd(), 'data', 'seed.json');

function readJSON(filePath: string) {
  if (!existsSync(filePath)) return null;
  try {
    const raw = readFileSync(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const couponCode = (body.coupon || '').trim().toUpperCase();
    if (!couponCode) {
      return NextResponse.json({ valid: false, error: 'No coupon provided' });
    }

    // Check newsletter-generated coupons (COZY10-XXXXX)
    if (couponCode.startsWith('COZY10-')) {
      const newsletter = readJSON(newsletterPath);
      if (newsletter && newsletter.subscribers) {
        const found = newsletter.subscribers.find((s: any) => s.coupon === couponCode);
        if (found) {
          return NextResponse.json({ valid: true, discountPercent: 10, source: 'newsletter' });
        }
      }
    }

    // Check seed.json coupons (admin-created)
    const seed = readJSON(seedPath);
    if (seed && seed.coupons) {
      const found = seed.coupons.find((c: any) => c.code === couponCode && c.active);
      if (found) {
        let discountPercent = 0;
        if (found.type === 'PERCENT') {
          discountPercent = found.value;
        } else if (found.type === 'FIXED') {
          // For fixed-amount coupons, return cents instead
          return NextResponse.json({ valid: true, discountCents: found.value, source: 'admin' });
        }
        return NextResponse.json({ valid: true, discountPercent, source: 'admin' });
      }
    }

    return NextResponse.json({ valid: false, error: 'Invalid coupon code' });
  } catch (error) {
    return NextResponse.json({ valid: false, error: 'Server error' }, { status: 500 });
  }
}
