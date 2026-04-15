import { NextRequest, NextResponse } from 'next/server';
import { categories } from '@/lib/mockData';
import { ApiResponse, Category, CreateCategoryInput } from '@/types';
import { generateId } from '@/lib/utils';

/**
 * GET /api/categories
 * Returns all categories.
 */
export async function GET(): Promise<NextResponse<ApiResponse<Category[]>>> {
  return NextResponse.json({ success: true, data: categories }, { status: 200 });
}

/**
 * POST /api/categories
 * Creates a new category.
 * Body: CreateCategoryInput
 */
export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse<Category>>> {
  try {
    const body: CreateCategoryInput = await request.json();

    if (!body.name || body.name.trim() === '') {
      return NextResponse.json(
        { success: false, error: 'Field "name" is required' },
        { status: 400 }
      );
    }

    // Name uniqueness check (case-insensitive)
    if (categories.some((c) => c.name.toLowerCase() === body.name.toLowerCase())) {
      return NextResponse.json(
        { success: false, error: `A category named "${body.name}" already exists` },
        { status: 409 }
      );
    }

    const now = new Date().toISOString();
    const newCategory: Category = {
      id: `cat-${generateId()}`,
      name: body.name.trim(),
      description: body.description?.trim() ?? '',
      createdAt: now,
      updatedAt: now,
    };

    categories.push(newCategory);

    return NextResponse.json({ success: true, data: newCategory }, { status: 201 });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid JSON payload' },
      { status: 400 }
    );
  }
}
