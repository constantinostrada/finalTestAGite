import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { StockPageClient } from './StockPageClient';
import { Product, StockMovement } from '@/types';

type PageProps = { params: { id: string } };

async function getProduct(id: string): Promise<Product | null> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';
  const res = await fetch(`${baseUrl}/api/products/${id}`, { cache: 'no-store' });
  if (!res.ok) return null;
  const json = await res.json();
  return json.data ?? null;
}

async function getStockMovements(id: string): Promise<StockMovement[]> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';
  const res = await fetch(`${baseUrl}/api/products/${id}/stock`, {
    cache: 'no-store',
  });
  if (!res.ok) return [];
  const json = await res.json();
  return json.data ?? [];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const product = await getProduct(params.id);
  return {
    title: product ? `Stock: ${product.name} | finalTestAGite` : 'Gestión de stock',
    description: product
      ? `Historial de movimientos de stock para ${product.name}`
      : 'Gestión de stock',
  };
}

export default async function StockPage({ params }: PageProps) {
  const [product, movements] = await Promise.all([
    getProduct(params.id),
    getStockMovements(params.id),
  ]);

  if (!product) notFound();

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <nav className="breadcrumb" aria-label="Navegación">
            <Link href="/products" className="breadcrumb-link">
              Productos
            </Link>
            <span className="breadcrumb-sep">›</span>
            <span className="breadcrumb-current">Gestión de stock</span>
          </nav>
          <h1 className="page-title">Gestión de stock</h1>
          <p className="page-subtitle">
            Historial de movimientos para <strong>{product.name}</strong>
          </p>
        </div>
      </div>

      <StockPageClient
        initialProduct={product}
        initialMovements={movements}
      />
    </div>
  );
}
