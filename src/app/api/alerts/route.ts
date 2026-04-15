import { NextResponse } from 'next/server';
import { products, stockMovements } from '@/lib/mockData';
import { ApiResponse, StockAlert } from '@/types';

export async function GET() {
  const alerts: StockAlert[] = products
    .filter((p) => p.currentStock < p.minimumStock)
    .map((p) => {
      // Find the most recent movement for this product
      const productMovements = stockMovements
        .filter((m) => m.productId === p.id)
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );

      const deficit = p.minimumStock - p.currentStock;
      const severity: StockAlert['severity'] =
        p.currentStock === 0 || deficit >= p.minimumStock * 0.8
          ? 'critical'
          : 'warning';

      return {
        productId: p.id,
        productName: p.name,
        productSku: p.sku,
        categoryName: p.categoryName,
        currentStock: p.currentStock,
        minimumStock: p.minimumStock,
        deficit,
        severity,
        lastMovementAt: productMovements[0]?.createdAt ?? null,
      };
    })
    // Sort: critical first, then by largest deficit
    .sort((a, b) => {
      if (a.severity !== b.severity) {
        return a.severity === 'critical' ? -1 : 1;
      }
      return b.deficit - a.deficit;
    });

  const response: ApiResponse<StockAlert[]> = { success: true, data: alerts };
  return NextResponse.json(response);
}
