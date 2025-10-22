import { NextRequest, NextResponse } from 'next/server';
import { readJSON } from '../../../../lib/jsonstore';

export async function POST(req: NextRequest) {
  try {
    const { password } = await req.json();
    const seed = await readJSON('seed.json') as any;
    
    if (password === seed.admin.password) {
      // Simple token (in production use JWT with secret)
      const token = Buffer.from(`admin:${Date.now()}`).toString('base64');
      return NextResponse.json({ success: true, token });
    }
    
    return NextResponse.json({ success: false, error: 'Invalid password' }, { status: 401 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Login failed' }, { status: 500 });
  }
}
