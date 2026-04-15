import { NextRequest, NextResponse } from 'next/server';
import { products } from '@/lib/mockData';
import { ApiResponse, Product, UpdateProductInput } from '@/types';

type RouteContext = { params: { id: string } };

/**
 * GET /api/products/[id]
 * Returns a single product by id.
 */
export async function GET(
  _request: NextRequest,
  { params }: RouteContext
): Promise<NextResponse<ApiResponse<Product>>> {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return NextResponse.json(
      { success: false, error: `Product with id "${params.id}" not found` },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, data: product }, { status: 200 });
}

/**
 * PUT /api/products/[id]
 * Partially updates a product (all fields optional).
 * Body: UpdateProductInput
 */
export async function PUT(
  request: NextRequest,
  { params }: RouteContext
): Promise<NextResponse<ApiResponse<Product>>> {
  try {
    const index = products.findIndex((p) => p.id === params.id);

    if (index === -1) {
      return NextResponse.json(
        { success: false, error: `Product with id "${params.id}" not found` },
        { status: 404 }
      );
    }

    const body: UpdateProductInput = await request.json();

    // If SKU is being changed, ensure uniqueness
    if (body.sku && body.sku !== products[index]!.sku) {
      if (products.some((p) => p.sku === body.sku)) {
        return NextResponse.json(
          { success: false, error: `A product with SKU "${body.sku}" already exists` },
          { status: 409 }
        );
      }
    }

    const updated: Product = {
      ...products[index]!,
      ...body,
      id: params.id, // immutable
      updatedAt: new Date().toISOString(),
    };

    products[index] = updated;

    return NextResponse.json({ success: true, data: updated }, { status: 200 });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid JSON payload' },
      { status: 400 }
    );
  }
}

/**
 * DELETE /api/products/[id]
 * Removes a product by id.
 */
export async function DELETE(
  _request: NextRequest,
  { params }: RouteContext
): Promise<NextResponse<ApiResponse<null>>> {
  const index = products.findIndex((p) => p.id === params.id);

  if (index === -1) {
    return NextResponse.json(
      { success: false, error: `Product with id "${params.id}" not found` },
      { status: 404 }
    );
  }

  products.splice(index, 1);

  return NextResponse.json(
    { success: true, message: `Product "${params.id}" deleted successfully`, data: null },
    { status: 200 }
  );
}
