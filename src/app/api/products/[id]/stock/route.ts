import { NextRequest, NextResponse } from 'next/server';
import {
  productsStore,
  stockMovementsStore,
  generateId,
  getProductWithCategory,
} from '@/lib/mockData';
import { StockMovement, StockMovementType } from '@/types';

type RouteParams = { params: { id: string } };

export async function GET(_request: NextRequest, { params }: RouteParams) {
  const product = productsStore.find((p) => p.id === params.id);
  if (!product) {
    return NextResponse.json(
      { success: false, error: 'Producto no encontrado' },
      { status: 404 }
    );
  }

  const movements = stockMovementsStore
    .filter((m) => m.productId === params.id)
    .sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .map((m) => ({
      ...m,
      product: { id: product.id, name: product.name, sku: product.sku },
    }));

  return NextResponse.json({ success: true, data: movements });
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const index = productsStore.findIndex((p) => p.id === params.id);
    if (index === -1) {
      return NextResponse.json(
        { success: false, error: 'Producto no encontrado' },
        { status: 404 }
      );
    }

    const body = await request.json();
    const { type, quantity, reason } = body;

    // Validate type
    if (type !== 'entrada' && type !== 'salida') {
      return NextResponse.json(
        { success: false, error: 'El tipo debe ser "entrada" o "salida"' },
        { status: 400 }
      );
    }

    // Validate quantity
    const qty = Number(quantity);
    if (isNaN(qty) || qty <= 0 || !Number.isInteger(qty)) {
      return NextResponse.json(
        { success: false, error: 'La cantidad debe ser un número entero positivo' },
        { status: 400 }
      );
    }

    // Validate reason
    if (!reason?.trim()) {
      return NextResponse.json(
        { success: false, error: 'El motivo es obligatorio' },
        { status: 400 }
      );
    }

    const product = productsStore[index]!;

    // Check stock availability for salida
    if (type === 'salida' && product.stock < qty) {
      return NextResponse.json(
        {
          success: false,
          error: `Stock insuficiente. Stock actual: ${product.stock}`,
        },
        { status: 400 }
      );
    }

    const previousStock = product.stock;
    const newStock =
      (type as StockMovementType) === 'entrada'
        ? previousStock + qty
        : previousStock - qty;

    // Update product stock
    productsStore[index] = {
      ...product,
      stock: newStock,
      updatedAt: new Date().toISOString(),
    };

    // Record movement
    const movement: StockMovement = {
      id: `mov-${generateId()}`,
      productId: params.id,
      type: type as StockMovementType,
      quantity: qty,
      reason: reason.trim(),
      previousStock,
      newStock,
      createdAt: new Date().toISOString(),
    };

    stockMovementsStore.push(movement);

    return NextResponse.json(
      {
        success: true,
        data: {
          movement: {
            ...movement,
            product: {
              id: product.id,
              name: product.name,
              sku: product.sku,
            },
          },
          product: getProductWithCategory(productsStore[index]!),
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: 'Error al procesar la solicitud' },
      { status: 500 }
    );
  }
}
