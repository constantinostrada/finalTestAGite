import { NextRequest, NextResponse } from 'next/server';
import {
  productsStore,
  categoriesStore,
  getProductWithCategory,
} from '@/lib/mockData';

type RouteParams = { params: { id: string } };

export async function GET(_request: NextRequest, { params }: RouteParams) {
  const product = productsStore.find((p) => p.id === params.id);
  if (!product) {
    return NextResponse.json(
      { success: false, error: 'Producto no encontrado' },
      { status: 404 }
    );
  }
  return NextResponse.json({
    success: true,
    data: getProductWithCategory(product),
  });
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const index = productsStore.findIndex((p) => p.id === params.id);
    if (index === -1) {
      return NextResponse.json(
        { success: false, error: 'Producto no encontrado' },
        { status: 404 }
      );
    }

    const body = await request.json();
    const { name, description, price, categoryId, sku, imageUrl, isActive } = body;

    // Validation
    if (!name?.trim()) {
      return NextResponse.json(
        { success: false, error: 'El nombre es obligatorio' },
        { status: 400 }
      );
    }
    if (!sku?.trim()) {
      return NextResponse.json(
        { success: false, error: 'El SKU es obligatorio' },
        { status: 400 }
      );
    }
    if (price === undefined || price === null || isNaN(Number(price)) || Number(price) < 0) {
      return NextResponse.json(
        { success: false, error: 'El precio debe ser un número positivo' },
        { status: 400 }
      );
    }
    if (!categoryId) {
      return NextResponse.json(
        { success: false, error: 'La categoría es obligatoria' },
        { status: 400 }
      );
    }

    const categoryExists = categoriesStore.some((c) => c.id === categoryId);
    if (!categoryExists) {
      return NextResponse.json(
        { success: false, error: 'Categoría no encontrada' },
        { status: 400 }
      );
    }

    const skuConflict = productsStore.some(
      (p) =>
        p.id !== params.id &&
        p.sku.toLowerCase() === sku.trim().toLowerCase()
    );
    if (skuConflict) {
      return NextResponse.json(
        { success: false, error: 'El SKU ya está en uso por otro producto' },
        { status: 409 }
      );
    }

    const existing = productsStore[index]!;
    const updated = {
      ...existing,
      name: name.trim(),
      description: description?.trim() ?? '',
      price: Number(price),
      categoryId,
      sku: sku.trim().toUpperCase(),
      imageUrl: imageUrl?.trim() || undefined,
      isActive: isActive !== false,
      updatedAt: new Date().toISOString(),
    };

    productsStore[index] = updated;

    return NextResponse.json({
      success: true,
      data: getProductWithCategory(updated),
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Error al procesar la solicitud' },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  const index = productsStore.findIndex((p) => p.id === params.id);
  if (index === -1) {
    return NextResponse.json(
      { success: false, error: 'Producto no encontrado' },
      { status: 404 }
    );
  }

  productsStore.splice(index, 1);

  return NextResponse.json({
    success: true,
    message: 'Producto eliminado correctamente',
  });
}
