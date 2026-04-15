/**
 * In-memory mock data store for products, categories, and stock movements.
 * All mutations operate on these module-level arrays so data persists across
 * requests during a single server process (ideal for development / testing).
 */

import { Category, Product, StockMovement } from '@/types';

// ---------------------------------------------------------------------------
// Categories
// ---------------------------------------------------------------------------

export const categories: Category[] = [
  {
    id: 'cat-1',
    name: 'Electronics',
    description: 'Consumer electronics and gadgets',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'cat-2',
    name: 'Clothing',
    description: 'Apparel and accessories',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'cat-3',
    name: 'Home & Garden',
    description: 'Furniture, tools, and home decor',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'cat-4',
    name: 'Sports',
    description: 'Sporting goods and fitness equipment',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
];

// ---------------------------------------------------------------------------
// Products
// ---------------------------------------------------------------------------

export const products: Product[] = [
  {
    id: 'prod-1',
    name: 'Wireless Headphones',
    description: 'Over-ear noise-cancelling Bluetooth headphones',
    sku: 'ELEC-WH-001',
    price: 149.99,
    stock: 42,
    categoryId: 'cat-1',
    imageUrl: 'https://placehold.co/400x400?text=Headphones',
    isActive: true,
    createdAt: '2024-01-10T08:00:00.000Z',
    updatedAt: '2024-01-10T08:00:00.000Z',
  },
  {
    id: 'prod-2',
    name: 'Mechanical Keyboard',
    description: 'TKL mechanical keyboard with RGB backlighting',
    sku: 'ELEC-KB-002',
    price: 89.99,
    stock: 18,
    categoryId: 'cat-1',
    imageUrl: 'https://placehold.co/400x400?text=Keyboard',
    isActive: true,
    createdAt: '2024-01-11T08:00:00.000Z',
    updatedAt: '2024-01-11T08:00:00.000Z',
  },
  {
    id: 'prod-3',
    name: 'Running Jacket',
    description: 'Lightweight wind-resistant running jacket',
    sku: 'CLTH-RJ-001',
    price: 59.99,
    stock: 75,
    categoryId: 'cat-2',
    imageUrl: 'https://placehold.co/400x400?text=Jacket',
    isActive: true,
    createdAt: '2024-01-12T08:00:00.000Z',
    updatedAt: '2024-01-12T08:00:00.000Z',
  },
  {
    id: 'prod-4',
    name: 'Yoga Mat',
    description: 'Non-slip 6mm thick yoga mat with carrying strap',
    sku: 'SPRT-YM-001',
    price: 29.99,
    stock: 120,
    categoryId: 'cat-4',
    imageUrl: 'https://placehold.co/400x400?text=YogaMat',
    isActive: true,
    createdAt: '2024-01-13T08:00:00.000Z',
    updatedAt: '2024-01-13T08:00:00.000Z',
  },
  {
    id: 'prod-5',
    name: 'Garden Shovel',
    description: 'Heavy-duty stainless steel garden shovel',
    sku: 'HOME-GS-001',
    price: 24.99,
    stock: 0,
    categoryId: 'cat-3',
    imageUrl: 'https://placehold.co/400x400?text=Shovel',
    isActive: false,
    createdAt: '2024-01-14T08:00:00.000Z',
    updatedAt: '2024-01-14T08:00:00.000Z',
  },
];

// ---------------------------------------------------------------------------
// Stock movements
// ---------------------------------------------------------------------------

export const stockMovements: StockMovement[] = [
  {
    id: 'mov-1',
    productId: 'prod-1',
    type: 'in',
    quantity: 50,
    previousStock: 0,
    newStock: 50,
    reason: 'Initial stock',
    createdAt: '2024-01-10T08:00:00.000Z',
  },
  {
    id: 'mov-2',
    productId: 'prod-1',
    type: 'out',
    quantity: 8,
    previousStock: 50,
    newStock: 42,
    reason: 'Customer orders',
    createdAt: '2024-01-15T12:00:00.000Z',
  },
  {
    id: 'mov-3',
    productId: 'prod-2',
    type: 'in',
    quantity: 20,
    previousStock: 0,
    newStock: 20,
    reason: 'Initial stock',
    createdAt: '2024-01-11T08:00:00.000Z',
  },
  {
    id: 'mov-4',
    productId: 'prod-2',
    type: 'out',
    quantity: 2,
    previousStock: 20,
    newStock: 18,
    reason: 'Customer orders',
    createdAt: '2024-01-16T09:00:00.000Z',
  },
  {
    id: 'mov-5',
    productId: 'prod-5',
    type: 'adjustment',
    quantity: 0,
    previousStock: 10,
    newStock: 0,
    reason: 'Inventory recount — units damaged',
    createdAt: '2024-01-20T14:00:00.000Z',
  },
];
