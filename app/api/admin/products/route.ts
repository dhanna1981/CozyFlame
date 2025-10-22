import { NextRequest, NextResponse } from 'next/server';
import { readJSON, writeJSON } from '../../../../lib/jsonstore';

export async function GET(req: NextRequest) {
  try {
    const cookie = req.cookies.get('admin_session');
    if (!cookie) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const seed = await readJSON('seed.json') as any;
    
    return NextResponse.json({ products: seed.products || [] });
  } catch (error) {
    return NextResponse.json({ products: [] });
  }
}

export async function POST(req: NextRequest) {
  try {
    const cookie = req.cookies.get('admin_session');
    if (!cookie) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const productData = await req.json();
    const seed = await readJSON('seed.json') as any;

    // Validate required fields
    if (!productData.title || !productData.slug) {
      return NextResponse.json({ error: 'Title and slug are required' }, { status: 400 });
    }

    // Check if slug already exists
    if (seed.products.some((p: any) => p.slug === productData.slug)) {
      return NextResponse.json({ error: 'Slug already exists' }, { status: 400 });
    }

    // Generate unique ID
    const id = `prod-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    const newProduct = {
      id,
      slug: productData.slug,
      title: productData.title,
      type: productData.type || 'OIL',
      priceCents: productData.priceCents || 995,
      description: productData.description || '',
      scentNotes: productData.scentNotes || '',
      volumeMl: productData.volumeMl || 10,
      stock: productData.stock || 100,
      imageUrl: productData.imageUrl || '',
      isActive: true
    };

    seed.products.push(newProduct);
    await writeJSON('seed.json', seed);

    return NextResponse.json({ success: true, product: newProduct });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const cookie = req.cookies.get('admin_session');
    if (!cookie) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { productId, isActive } = await req.json();
    const seed = await readJSON('seed.json') as any;
    
    const productIndex = seed.products.findIndex((p: any) => p.id === productId);
    if (productIndex === -1) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    seed.products[productIndex].isActive = isActive;
    await writeJSON('seed.json', seed);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
  }
}

// PUT endpoint to update an existing product
export async function PUT(req: NextRequest) {
  try {
    const cookie = req.cookies.get('admin_session');
    if (!cookie) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const updatedProduct = await req.json();
    
    // Validation
    if (!updatedProduct.id || !updatedProduct.title || !updatedProduct.slug) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const seed = await readJSON('seed.json') as any;
    
    const productIndex = seed.products.findIndex((p: any) => p.id === updatedProduct.id);
    if (productIndex === -1) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    // Check if slug is already used by another product
    const slugExists = seed.products.some((p: any) => p.slug === updatedProduct.slug && p.id !== updatedProduct.id);
    if (slugExists) {
      return NextResponse.json({ error: 'Slug already exists' }, { status: 400 });
    }

    // Update the product
    seed.products[productIndex] = updatedProduct;
    await writeJSON('seed.json', seed);

    return NextResponse.json({ success: true, product: updatedProduct });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const cookie = req.cookies.get('admin_session');
    if (!cookie) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { productId } = await req.json();
    const seed = await readJSON('seed.json') as any;
    
    const productIndex = seed.products.findIndex((p: any) => p.id === productId);
    if (productIndex === -1) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    // Remove the product completely
    seed.products.splice(productIndex, 1);
    await writeJSON('seed.json', seed);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}
