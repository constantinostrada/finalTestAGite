import { NextRequest, NextResponse } from 'next/server';
import { products, stockMovements } from '@/lib/mockData';
import { ApiResponse, CreateStockMovementInput, StockMovement } from '@/types';
import { generateId } from '@/lib/utils';

const VALID_TYPES = ['in', 'out', 'adjustment'] as const;

/**
 * GET /api/stock/movements
 * Returns all stock movements.
 * Optional query params:
 *   - productId: filter by product
 *   - type: filter by movement type ("in" | "out" | "adjustment")
 */
export async function GET(request: NextRequest): Promise<NextResponse<ApiResponse<StockMovement[]>>> {
  const { searchParams } = request.nextUrl;

  const productId = searchParams.get('productId');
  const type = searchParams.get('type');

  let result = [...stockMovements];

  if (productId) {
    result = result.filter((m) => m.productId === productId);
  }

  if (type) {
    if (!VALID_TYPES.includes(type as (typeof VALID_TYPES)[number])) {
      return NextResponse.json(
        {
          success: false,
          error: `Invalid type "${type}". Must be one of: ${VALID_TYPES.join(', ')}`,
        },
        { status: 400 }
      );
    }
    result = result.filter((m) => m.type === type);
  }

  // Return in reverse-chronological order (most recent first)
  result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return NextResponse.json({ success: true, data: result }, { status: 200 });
}

/**
 * POST /api/stock/movements
 * Records a new stock movement and updates the product's stock level.
 * Body: CreateStockMovementInput
 *
 * Movement semantics:
 *   - "in"         → stock increases by quantity
 *   - "out"        → stock decreases by quantity (cannot go below 0)
 *   - "adjustment" → stock is set to quantity (absolute value)
 */
export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<StockMovement>>> {
  try {
    const body: CreateStockMovementInput = await request.json();

    // Validate required fields
    if (!body.productId) {
      return NextResponse.json(
        { success: false, error: 'Field "productId" is required' },
        { status: 400 }
      );
    }

    if (!body.type || !VALID_TYPES.includes(body.type)) {
      return NextResponse.json(
        {
          success: false,
          error: `Field "type" must be one of: ${VALID_TYPES.join(', ')}`,
        },
        { status: 400 }
      );
    }

    if (body.quantity === undefined || body.quantity === null) {
      return NextResponse.json(
        { success: false, error: 'Field "quantity" is required' },
        { status: 400 }
      );
    }

    if (typeof body.quantity !== 'number' || body.quantity < 0) {
      return NextResponse.json(
        { success: false, error: 'Field "quantity" must be a non-negative number' },
        { status: 400 }
      );
    }

    if (!body.reason || body.reason.trim() === '') {
      return NextResponse.json(
        { success: false, error: 'Field "reason" is required' },
        { status: 400 }
      );
    }

    // Find the product
    const productIndex = products.findIndex((p) => p.id === body.productId);
    if (productIndex === -1) {
      return NextResponse.json(
        { success: false, error: `Product with id "${body.productId}" not found` },
        { status: 404 }
      );
    }

    const product = products[productIndex]!;
    const previousStock = product.stock;
    let newStock: number;

    switch (body.type) {
      case 'in':
        newStock = previousStock + body.quantity;
        break;
      case 'out':
        newStock = previousStock - body.quantity;
        if (newStock < 0) {
          return NextResponse.json(
            {
              success: false,
              error: `Insufficient stock. Current stock is ${previousStock}, requested ${body.quantity}`,
            },
            { status: 422 }
          );
        }
        break;
      case 'adjustment':
        newStock = body.quantity;
        break;
    }

    // Persist the stock update
    products[productIndex] = {
      ...product,
      stock: newStock,
      updatedAt: new Date().toISOString(),
    };

    // Record the movement
    const movement: StockMovement = {
      id: `mov-${generateId()}`,
      productId: body.productId,
      type: body.type,
      quantity: body.quantity,
      previousStock,
      newStock,
      reason: body.reason.trim(),
      createdAt: new Date().toISOString(),
    };

    stockMovements.push(movement);

    return NextResponse.json({ success: true, data: movement }, { status: 201 });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid JSON payload' },
      { status: 400 }
    );
  }
}
