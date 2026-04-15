import { NextRequest, NextResponse } from 'next/server';
import {
  productsStore,
  categoriesStore,
  generateId,
  getProductWithCategory,
} from '@/lib/mockData';
import { Product } from '@/types';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const search = searchParams.get('search') ?? '';
  const categoryId = searchParams.get('categoryId') ?? '';
  const isActive = searchParams.get('isActive');

  let filtered = productsStore.filter((p) => {
    const matchesSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = !categoryId || p.categoryId === categoryId;
    const matchesActive =
      isActive === null ||
      isActive === '' ||
      (isActive === 'true' ? p.isActive : !p.isActive);
    return matchesSearch && matchesCategory && matchesActive;
  });

  const withCategories = filtered.map(getProductWithCategory);

  return NextResponse.json({
    success: true,
    data: withCategories,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, price, stock, categoryId, sku, imageUrl, isActive } =
      body;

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
    if (stock === undefined || stock === null || isNaN(Number(stock)) || Number(stock) < 0) {
      return NextResponse.json(
        { success: false, error: 'El stock debe ser un número positivo' },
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

    const skuExists = productsStore.some(
      (p) => p.sku.toLowerCase() === sku.trim().toLowerCase()
    );
    if (skuExists) {
      return NextResponse.json(
        { success: false, error: 'El SKU ya está en uso' },
        { status: 409 }
      );
    }

    const now = new Date().toISOString();
    const newProduct: Product = {
      id: `prod-${generateId()}`,
      name: name.trim(),
      description: description?.trim() ?? '',
      price: Number(price),
      stock: Number(stock),
      categoryId,
      sku: sku.trim().toUpperCase(),
      imageUrl: imageUrl?.trim() || undefined,
      isActive: isActive !== false,
      createdAt: now,
      updatedAt: now,
    };

    productsStore.push(newProduct);

    return NextResponse.json(
      { success: true, data: getProductWithCategory(newProduct) },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: 'Error al procesar la solicitud' },
      { status: 500 }
    );
  }
}
