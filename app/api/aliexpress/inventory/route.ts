import { NextRequest, NextResponse } from 'next/server';
import { getInventory } from '../../../../lib/aliexpress';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const externalId = searchParams.get('externalId');

    if (!externalId) {
      return NextResponse.json({ error: 'externalId required' }, { status: 400 });
    }

    const inventory = getInventory(externalId);
    return NextResponse.json(inventory);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch inventory' }, { status: 500 });
  }
}
