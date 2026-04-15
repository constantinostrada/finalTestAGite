import { NextRequest, NextResponse } from 'next/server';
import { mockProducts } from '@/lib/mockData';

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const product = mockProducts.find((p) => p.id === params.id);

  if (!product) {
    return NextResponse.json(
      { success: false, error: 'Product not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, data: product }, { status: 200 });
}
