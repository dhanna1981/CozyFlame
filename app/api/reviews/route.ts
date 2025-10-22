import { NextRequest, NextResponse } from 'next/server';
import { readJSON, writeJSON } from '../../../lib/jsonstore';
import { v4 as uuidv4 } from 'uuid';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const productId = searchParams.get('productId');

    if (!productId) {
      return NextResponse.json({ error: 'productId required' }, { status: 400 });
    }

    const reviews = await readJSON('reviews.json') as any[];
    const productReviews = reviews.filter((r: any) => r.productId === productId);

    return NextResponse.json({ reviews: productReviews });
  } catch (error) {
    return NextResponse.json({ reviews: [] });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { productId, rating, title, comment, author } = await req.json();

    if (!productId || !rating || !title || !comment || !author) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json({ error: 'Rating must be 1-5' }, { status: 400 });
    }

    const reviews = await readJSON('reviews.json') as any[];
    
    const newReview = {
      id: uuidv4(),
      productId,
      rating,
      title,
      comment,
      author,
      createdAt: new Date().toISOString(),
      verified: false
    };

    reviews.push(newReview);
    await writeJSON('reviews.json', reviews);

    return NextResponse.json({ success: true, review: newReview });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to submit review' }, { status: 500 });
  }
}
