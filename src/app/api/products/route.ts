import { NextRequest, NextResponse } from 'next/server';
import { products } from '@/lib/mockData';
import { ApiResponse, CreateProductInput, Product } from '@/types';
import { generateId } from '@/lib/utils';

/**
 * GET /api/products
 * Returns all products. Supports optional query params:
 *   - categoryId: filter by category
 *   - isActive: filter by active status ("true" | "false")
 *   - search: partial, case-insensitive match on name or SKU
 */
export async function GET(request: NextRequest): Promise<NextResponse<ApiResponse<Product[]>>> {
  const { searchParams } = request.nextUrl;

  const categoryId = searchParams.get('categoryId');
  const isActiveParam = searchParams.get('isActive');
  const search = searchParams.get('search')?.toLowerCase();

  let result = [...products];

  if (categoryId) {
    result = result.filter((p) => p.categoryId === categoryId);
  }

  if (isActiveParam !== null) {
    const isActive = isActiveParam === 'true';
    result = result.filter((p) => p.isActive === isActive);
  }

  if (search) {
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(search) || p.sku.toLowerCase().includes(search)
    );
  }

  return NextResponse.json({ success: true, data: result }, { status: 200 });
}

/**
 * POST /api/products
 * Creates a new product.
 * Body: CreateProductInput
 */
export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse<Product>>> {
  try {
    const body: CreateProductInput = await request.json();

    // Validate required fields
    const required = ['name', 'description', 'sku', 'price', 'stock', 'categoryId'] as const;
    for (const field of required) {
      if (body[field] === undefined || body[field] === null || body[field] === '') {
        return NextResponse.json(
          { success: false, error: `Field "${field}" is required` },
          { status: 400 }
        );
      }
    }

    // SKU uniqueness check
    if (products.some((p) => p.sku === body.sku)) {
      return NextResponse.json(
        { success: false, error: `A product with SKU "${body.sku}" already exists` },
        { status: 409 }
      );
    }

    const now = new Date().toISOString();
    const newProduct: Product = {
      id: `prod-${generateId()}`,
      name: body.name,
      description: body.description,
      sku: body.sku,
      price: body.price,
      stock: body.stock,
      categoryId: body.categoryId,
      imageUrl: body.imageUrl,
      isActive: body.isActive ?? true,
      createdAt: now,
      updatedAt: now,
    };

    products.push(newProduct);

    return NextResponse.json({ success: true, data: newProduct }, { status: 201 });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid JSON payload' },
      { status: 400 }
    );
  }
}
