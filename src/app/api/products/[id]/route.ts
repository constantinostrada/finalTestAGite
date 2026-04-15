import { NextRequest, NextResponse } from 'next/server';
import { products } from '@/lib/mockData';
import { ApiResponse, Product } from '@/types';

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    const response: ApiResponse = {
      success: false,
      error: `Product with id "${params.id}" not found`,
    };
    return NextResponse.json(response, { status: 404 });
  }

  const response: ApiResponse<Product> = { success: true, data: product };
  return NextResponse.json(response);
}
