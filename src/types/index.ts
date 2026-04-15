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

// ─── Inventory Domain Types ───────────────────────────────────────────────────

export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  categoryId: string;
  categoryName: string;
  description: string;
  price: number;
  currentStock: number;
  minimumStock: number;
  unit: string;
  createdAt: string;
  updatedAt: string;
}

export type MovementType = 'entry' | 'exit' | 'adjustment';

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  productSku: string;
  type: MovementType;
  quantity: number;
  previousStock: number;
  newStock: number;
  reason: string;
  userId: string;
  userName: string;
  createdAt: string;
}

export interface StockAlert {
  productId: string;
  productName: string;
  productSku: string;
  categoryName: string;
  currentStock: number;
  minimumStock: number;
  deficit: number;
  severity: 'critical' | 'warning';
  lastMovementAt: string | null;
}

export interface MovementFilters {
  productId?: string;
  type?: MovementType | '';
  dateFrom?: string;
  dateTo?: string;
}
