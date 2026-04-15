import { NextResponse } from 'next/server';
import { categoriesStore } from '@/lib/mockData';

export async function GET() {
  return NextResponse.json({
    success: true,
    data: categoriesStore,
  });
}
