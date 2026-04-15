import { NextRequest, NextResponse } from 'next/server';
import { mockProducts } from '@/lib/mockData';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search')?.toLowerCase() ?? '';
  const categoryId = searchParams.get('categoryId') ?? '';
  const lowStock = searchParams.get('lowStock') === 'true';

  let products = [...mockProducts];

  if (search) {
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(search) ||
        p.sku.toLowerCase().includes(search)
    );
  }

  if (categoryId) {
    products = products.filter((p) => p.categoryId === categoryId);
  }

  if (lowStock) {
    products = products.filter((p) => p.currentStock <= p.minimumStock);
  }

  return NextResponse.json(
    {
      success: true,
      data: products,
      total: products.length,
    },
    { status: 200 }
  );
}
