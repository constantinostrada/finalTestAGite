import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProductForm } from '@/components/products/ProductForm';
import { Category, Product } from '@/types';

type PageProps = { params: { id: string } };

async function getProduct(id: string): Promise<Product | null> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';
  const res = await fetch(`${baseUrl}/api/products/${id}`, { cache: 'no-store' });
  if (!res.ok) return null;
  const json = await res.json();
  return json.data ?? null;
}

async function getCategories(): Promise<Category[]> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';
  const res = await fetch(`${baseUrl}/api/categories`, { cache: 'no-store' });
  if (!res.ok) return [];
  const json = await res.json();
  return json.data ?? [];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const product = await getProduct(params.id);
  return {
    title: product ? `Editar: ${product.name} | finalTestAGite` : 'Editar producto',
    description: product
      ? `Editar el producto ${product.name}`
      : 'Editar producto',
  };
}

export default async function EditProductPage({ params }: PageProps) {
  const [product, categories] = await Promise.all([
    getProduct(params.id),
    getCategories(),
  ]);

  if (!product) notFound();

  return (
    <div className="page-wrapper page-wrapper--narrow">
      <div className="page-header">
        <div>
          <nav className="breadcrumb" aria-label="Navegación">
            <Link href="/products" className="breadcrumb-link">
              Productos
            </Link>
            <span className="breadcrumb-sep">›</span>
            <span className="breadcrumb-current">Editar producto</span>
          </nav>
          <h1 className="page-title">Editar producto</h1>
          <p className="page-subtitle">
            Modifica los datos de{' '}
            <strong>{product.name}</strong>
          </p>
        </div>
      </div>

      <div className="form-card">
        <ProductForm product={product} categories={categories} mode="edit" />
      </div>
    </div>
  );
}
