import { NextRequest, NextResponse } from 'next/server';
import { readJSON } from '../../../lib/jsonstore';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const productId = searchParams.get('productId');

    if (!productId) {
      return NextResponse.json({ error: 'productId required' }, { status: 400 });
    }

    const seed = await readJSON('seed.json') as any;
    const crossSellRules = seed.crossSellRules || [];
    const products = seed.products || [];

    // Find matching rule
    const rule = crossSellRules.find((r: any) => r.triggerProductId === productId);

    if (!rule) {
      return NextResponse.json({ products: [], message: '' });
    }

    // Get target products
    const targetProducts = products.filter((p: any) => 
      rule.targetProductSlugs.includes(p.slug)
    );

    return NextResponse.json({
      products: targetProducts,
      message: rule.message || 'You may also like'
    });
  } catch (error) {
    return NextResponse.json({ products: [], message: '' });
  }
}
