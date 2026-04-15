import { Metadata } from 'next';
import Link from 'next/link';
import { ProductForm } from '@/components/products/ProductForm';
import { Category } from '@/types';

export const metadata: Metadata = {
  title: 'Nuevo producto | finalTestAGite',
  description: 'Crear un nuevo producto en el catálogo',
};

async function getCategories(): Promise<Category[]> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';
  const res = await fetch(`${baseUrl}/api/categories`, { cache: 'no-store' });
  if (!res.ok) return [];
  const json = await res.json();
  return json.data ?? [];
}

export default async function NewProductPage() {
  const categories = await getCategories();

  return (
    <div className="page-wrapper page-wrapper--narrow">
      <div className="page-header">
        <div>
          <nav className="breadcrumb" aria-label="Navegación">
            <Link href="/products" className="breadcrumb-link">
              Productos
            </Link>
            <span className="breadcrumb-sep">›</span>
            <span className="breadcrumb-current">Nuevo producto</span>
          </nav>
          <h1 className="page-title">Nuevo producto</h1>
          <p className="page-subtitle">Completa el formulario para añadir un producto al catálogo</p>
        </div>
      </div>

      <div className="form-card">
        <ProductForm categories={categories} mode="create" />
      </div>
    </div>
  );
}
