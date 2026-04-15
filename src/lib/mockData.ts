import { Category, Product, StockMovement } from '@/types';

// ─── In-memory store ──────────────────────────────────────────────────────────
// In a real app this would be a database. For this demo we use module-level
// mutable arrays so data persists across requests within a single Node process.

export const categoriesStore: Category[] = [
  {
    id: 'cat-1',
    name: 'Electrónica',
    description: 'Dispositivos electrónicos y accesorios',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'cat-2',
    name: 'Ropa',
    description: 'Prendas de vestir y accesorios de moda',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'cat-3',
    name: 'Hogar',
    description: 'Artículos para el hogar y decoración',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'cat-4',
    name: 'Deportes',
    description: 'Equipamiento y ropa deportiva',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
];

export const productsStore: Product[] = [
  {
    id: 'prod-1',
    name: 'Laptop Pro 15"',
    description: 'Laptop de alto rendimiento con pantalla 4K y 32 GB de RAM.',
    price: 1299.99,
    stock: 15,
    categoryId: 'cat-1',
    sku: 'EL-LAP-001',
    isActive: true,
    createdAt: '2024-01-10T09:00:00.000Z',
    updatedAt: '2024-01-10T09:00:00.000Z',
  },
  {
    id: 'prod-2',
    name: 'Auriculares Inalámbricos',
    description: 'Auriculares Bluetooth con cancelación activa de ruido.',
    price: 249.99,
    stock: 42,
    categoryId: 'cat-1',
    sku: 'EL-AUR-002',
    isActive: true,
    createdAt: '2024-01-12T10:30:00.000Z',
    updatedAt: '2024-01-12T10:30:00.000Z',
  },
  {
    id: 'prod-3',
    name: 'Camiseta Deportiva',
    description: 'Camiseta transpirable de secado rápido para actividades físicas.',
    price: 29.99,
    stock: 5,
    categoryId: 'cat-4',
    sku: 'DEP-CAM-003',
    isActive: true,
    createdAt: '2024-02-01T08:00:00.000Z',
    updatedAt: '2024-02-01T08:00:00.000Z',
  },
  {
    id: 'prod-4',
    name: 'Silla Ergonómica',
    description: 'Silla de oficina con soporte lumbar ajustable y reposabrazos.',
    price: 399.0,
    stock: 0,
    categoryId: 'cat-3',
    sku: 'HOG-SIL-004',
    isActive: false,
    createdAt: '2024-02-15T11:00:00.000Z',
    updatedAt: '2024-03-01T14:00:00.000Z',
  },
];

export const stockMovementsStore: StockMovement[] = [
  {
    id: 'mov-1',
    productId: 'prod-1',
    type: 'entrada',
    quantity: 20,
    reason: 'Compra inicial de inventario',
    previousStock: 0,
    newStock: 20,
    createdAt: '2024-01-10T09:05:00.000Z',
  },
  {
    id: 'mov-2',
    productId: 'prod-1',
    type: 'salida',
    quantity: 5,
    reason: 'Ventas online',
    previousStock: 20,
    newStock: 15,
    createdAt: '2024-01-20T15:00:00.000Z',
  },
  {
    id: 'mov-3',
    productId: 'prod-2',
    type: 'entrada',
    quantity: 50,
    reason: 'Reposición de stock',
    previousStock: 0,
    newStock: 50,
    createdAt: '2024-01-12T10:35:00.000Z',
  },
  {
    id: 'mov-4',
    productId: 'prod-2',
    type: 'salida',
    quantity: 8,
    reason: 'Ventas en tienda',
    previousStock: 50,
    newStock: 42,
    createdAt: '2024-01-25T12:00:00.000Z',
  },
];

// ─── Helper functions ─────────────────────────────────────────────────────────

export function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}

export function getProductWithCategory(product: Product): Product {
  const category = categoriesStore.find((c) => c.id === product.categoryId);
  return { ...product, category };
}
