import { NextRequest, NextResponse } from 'next/server';
import { readJSON } from '../../../../lib/jsonstore';

export async function GET(req: NextRequest) {
  try {
    const cookie = req.cookies.get('admin_session');
    if (!cookie) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const logs = await readJSON('chatbot_logs.json') as any[];
    
    return NextResponse.json({ logs: logs || [] });
  } catch (error) {
    return NextResponse.json({ logs: [] });
  }
}
