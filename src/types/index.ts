// Common types used across the application

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export interface FormState {
  isSubmitting: boolean;
  errors: Record<string, string>;
  isDirty: boolean;
}

// ─── Inventory Domain ────────────────────────────────────────────────────────

export interface Category {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  categoryId: string;
  category?: Category;
  sku: string;
  imageUrl?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export type StockMovementType = 'entrada' | 'salida';

export interface StockMovement {
  id: string;
  productId: string;
  product?: Pick<Product, 'id' | 'name' | 'sku'>;
  type: StockMovementType;
  quantity: number;
  reason: string;
  previousStock: number;
  newStock: number;
  createdAt: string;
}

// ─── Form Schemas ─────────────────────────────────────────────────────────────

export interface ProductFormData {
  name: string;
  description: string;
  price: number | string;
  stock: number | string;
  categoryId: string;
  sku: string;
  imageUrl?: string;
  isActive: boolean;
}

export interface StockMovementFormData {
  type: StockMovementType;
  quantity: number | string;
  reason: string;
}

export type ProductFormErrors = Partial<Record<keyof ProductFormData, string>>;
export type StockMovementFormErrors = Partial<
  Record<keyof StockMovementFormData, string>
>;
