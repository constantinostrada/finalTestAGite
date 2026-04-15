import type { Metadata } from 'next';
import { mockProducts, mockCategories } from '@/lib/mockData';
import ProductsClient from './ProductsClient';

export const metadata: Metadata = {
  title: 'Product Inventory | finalTestAGite',
  description: 'View and manage your product inventory, stock levels, and categories.',
};

export default function ProductsPage() {
  // Data is sourced from mock data (no async fetch needed here).
  // In a real app this would be: const products = await fetchProducts()
  const products = mockProducts;
  const categories = mockCategories;

  return <ProductsClient products={products} categories={categories} />;
}
