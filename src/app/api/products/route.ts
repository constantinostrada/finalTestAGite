import { NextRequest, NextResponse } from 'next/server';
import { products } from '@/lib/mockData';
import { ApiResponse, Product } from '@/types';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const categoryId = searchParams.get('categoryId');
  const search = searchParams.get('search')?.toLowerCase();

  let filtered = [...products];

  if (categoryId) {
    filtered = filtered.filter((p) => p.categoryId === categoryId);
  }

  if (search) {
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(search) ||
        p.sku.toLowerCase().includes(search)
    );
  }

  const response: ApiResponse<Product[]> = { success: true, data: filtered };
  return NextResponse.json(response);
}
