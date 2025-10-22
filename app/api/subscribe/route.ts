import { NextResponse } from 'next/server';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import path from 'path';

const dataPath = path.resolve(process.cwd(), 'data', 'newsletter.json');

function readJSON() {
  if (!existsSync(dataPath)) return { subscribers: [] };
  try {
    const raw = readFileSync(dataPath, 'utf-8');
    return JSON.parse(raw);
  } catch (e) {
    return { subscribers: [] };
  }
}

function writeJSON(obj: any) {
  try {
    writeFileSync(dataPath, JSON.stringify(obj, null, 2), 'utf-8');
    return true;
  } catch (e) {
    return false;
  }
}

function generateCoupon() {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let code = 'COZY10-';
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = (body.email || '').toLowerCase().trim();
    if (!email || !email.includes('@')) {
      return NextResponse.json({ success: false, error: 'Invalid email' }, { status: 400 });
    }

    const data = readJSON();
    const exists = data.subscribers.find((s: any) => s.email === email);
    if (exists) {
      return NextResponse.json({ success: true, coupon: exists.coupon });
    }

    const coupon = generateCoupon();
    data.subscribers.push({ email, createdAt: new Date().toISOString(), coupon, source: body.source || 'unknown' });
    const ok = writeJSON(data);
    if (!ok) {
      return NextResponse.json({ success: false, error: 'Failed to save' }, { status: 500 });
    }

    return NextResponse.json({ success: true, coupon });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Server error' }, { status: 500 });
  }
}
