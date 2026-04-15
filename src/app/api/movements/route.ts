import { NextRequest, NextResponse } from 'next/server';
import { stockMovements } from '@/lib/mockData';
import { ApiResponse, StockMovement, MovementType } from '@/types';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const productId = searchParams.get('productId');
  const type = searchParams.get('type') as MovementType | null;
  const dateFrom = searchParams.get('dateFrom');
  const dateTo = searchParams.get('dateTo');

  let filtered = [...stockMovements];

  if (productId) {
    filtered = filtered.filter((m) => m.productId === productId);
  }

  if (type && ['entry', 'exit', 'adjustment'].includes(type)) {
    filtered = filtered.filter((m) => m.type === type);
  }

  if (dateFrom) {
    const from = new Date(dateFrom);
    filtered = filtered.filter((m) => new Date(m.createdAt) >= from);
  }

  if (dateTo) {
    // Include the full dateTo day
    const to = new Date(dateTo);
    to.setHours(23, 59, 59, 999);
    filtered = filtered.filter((m) => new Date(m.createdAt) <= to);
  }

  // Sort by most recent first
  filtered.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const response: ApiResponse<StockMovement[]> = {
    success: true,
    data: filtered,
  };
  return NextResponse.json(response);
}
