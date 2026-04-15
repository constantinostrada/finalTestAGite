// Mock data for the inventory management system

export interface Category {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  description: string;
  categoryId: string;
  category: Category;
  price: number;
  currentStock: number;
  minimumStock: number;
  unit: string;
  createdAt: string;
  updatedAt: string;
}

export interface StockMovement {
  id: string;
  productId: string;
  type: 'IN' | 'OUT' | 'ADJUSTMENT';
  quantity: number;
  previousStock: number;
  newStock: number;
  reason: string;
  createdAt: string;
}

export const mockCategories: Category[] = [
  {
    id: 'cat-001',
    name: 'Electronics',
    description: 'Electronic components and devices',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'cat-002',
    name: 'Office Supplies',
    description: 'Stationery and office essentials',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'cat-003',
    name: 'Furniture',
    description: 'Office and home furniture',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'cat-004',
    name: 'Tools & Hardware',
    description: 'Hand tools and power tools',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'cat-005',
    name: 'Consumables',
    description: 'Perishable and single-use items',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
];

export const mockProducts: Product[] = [
  {
    id: 'prod-001',
    name: 'Laptop Dell XPS 15',
    sku: 'ELC-DXPS-001',
    description: 'High-performance laptop for professionals',
    categoryId: 'cat-001',
    category: mockCategories[0],
    price: 1899.99,
    currentStock: 12,
    minimumStock: 5,
    unit: 'unit',
    createdAt: '2024-01-15T08:00:00Z',
    updatedAt: '2024-03-10T14:30:00Z',
  },
  {
    id: 'prod-002',
    name: 'Wireless Mouse Logitech MX3',
    sku: 'ELC-LMX3-002',
    description: 'Ergonomic wireless mouse with long battery life',
    categoryId: 'cat-001',
    category: mockCategories[0],
    price: 89.99,
    currentStock: 3,
    minimumStock: 10,
    unit: 'unit',
    createdAt: '2024-01-20T09:00:00Z',
    updatedAt: '2024-03-12T11:00:00Z',
  },
  {
    id: 'prod-003',
    name: 'USB-C Hub 7-in-1',
    sku: 'ELC-USB7-003',
    description: 'Multi-port USB-C hub with HDMI and card reader',
    categoryId: 'cat-001',
    category: mockCategories[0],
    price: 49.99,
    currentStock: 0,
    minimumStock: 15,
    unit: 'unit',
    createdAt: '2024-02-01T10:00:00Z',
    updatedAt: '2024-03-15T09:00:00Z',
  },
  {
    id: 'prod-004',
    name: 'A4 Paper Ream 80gsm',
    sku: 'OFF-A4P-004',
    description: 'High-quality printing paper, 500 sheets per ream',
    categoryId: 'cat-002',
    category: mockCategories[1],
    price: 8.99,
    currentStock: 200,
    minimumStock: 50,
    unit: 'ream',
    createdAt: '2024-01-10T07:00:00Z',
    updatedAt: '2024-03-08T16:00:00Z',
  },
  {
    id: 'prod-005',
    name: 'Ballpoint Pen Blue Box',
    sku: 'OFF-BPB-005',
    description: 'Box of 50 blue ballpoint pens',
    categoryId: 'cat-002',
    category: mockCategories[1],
    price: 12.50,
    currentStock: 8,
    minimumStock: 20,
    unit: 'box',
    createdAt: '2024-01-12T08:00:00Z',
    updatedAt: '2024-03-11T10:00:00Z',
  },
  {
    id: 'prod-006',
    name: 'Sticky Notes 3x3 Yellow',
    sku: 'OFF-STN-006',
    description: 'Pack of 12 yellow sticky note pads',
    categoryId: 'cat-002',
    category: mockCategories[1],
    price: 9.99,
    currentStock: 45,
    minimumStock: 30,
    unit: 'pack',
    createdAt: '2024-01-18T09:00:00Z',
    updatedAt: '2024-03-09T12:00:00Z',
  },
  {
    id: 'prod-007',
    name: 'Ergonomic Office Chair',
    sku: 'FRN-EOC-007',
    description: 'Adjustable lumbar support office chair',
    categoryId: 'cat-003',
    category: mockCategories[2],
    price: 399.00,
    currentStock: 6,
    minimumStock: 3,
    unit: 'unit',
    createdAt: '2024-01-25T10:00:00Z',
    updatedAt: '2024-03-14T15:00:00Z',
  },
  {
    id: 'prod-008',
    name: 'Standing Desk 140x70cm',
    sku: 'FRN-STD-008',
    description: 'Electric height-adjustable standing desk',
    categoryId: 'cat-003',
    category: mockCategories[2],
    price: 649.00,
    currentStock: 2,
    minimumStock: 2,
    unit: 'unit',
    createdAt: '2024-02-05T11:00:00Z',
    updatedAt: '2024-03-16T13:00:00Z',
  },
  {
    id: 'prod-009',
    name: 'Power Drill Bosch 18V',
    sku: 'TLS-PDB-009',
    description: 'Cordless power drill with 2 batteries',
    categoryId: 'cat-004',
    category: mockCategories[3],
    price: 189.99,
    currentStock: 15,
    minimumStock: 5,
    unit: 'unit',
    createdAt: '2024-01-22T08:00:00Z',
    updatedAt: '2024-03-07T10:00:00Z',
  },
  {
    id: 'prod-010',
    name: 'Screwdriver Set 12pc',
    sku: 'TLS-SDS-010',
    description: 'Professional screwdriver set with magnetic tips',
    categoryId: 'cat-004',
    category: mockCategories[3],
    price: 34.99,
    currentStock: 1,
    minimumStock: 8,
    unit: 'set',
    createdAt: '2024-01-28T09:00:00Z',
    updatedAt: '2024-03-13T11:00:00Z',
  },
  {
    id: 'prod-011',
    name: 'Measuring Tape 5m',
    sku: 'TLS-MT5-011',
    description: 'Heavy duty steel measuring tape',
    categoryId: 'cat-004',
    category: mockCategories[3],
    price: 14.99,
    currentStock: 22,
    minimumStock: 10,
    unit: 'unit',
    createdAt: '2024-02-10T08:00:00Z',
    updatedAt: '2024-03-10T09:00:00Z',
  },
  {
    id: 'prod-012',
    name: 'Cleaning Spray 5L',
    sku: 'CON-CLS-012',
    description: 'Multi-surface antibacterial cleaning spray',
    categoryId: 'cat-005',
    category: mockCategories[4],
    price: 24.99,
    currentStock: 30,
    minimumStock: 20,
    unit: 'bottle',
    createdAt: '2024-02-15T10:00:00Z',
    updatedAt: '2024-03-15T14:00:00Z',
  },
  {
    id: 'prod-013',
    name: 'Latex Gloves Box M',
    sku: 'CON-LGM-013',
    description: 'Box of 100 disposable latex gloves, medium',
    categoryId: 'cat-005',
    category: mockCategories[4],
    price: 18.99,
    currentStock: 4,
    minimumStock: 10,
    unit: 'box',
    createdAt: '2024-02-18T09:00:00Z',
    updatedAt: '2024-03-16T10:00:00Z',
  },
  {
    id: 'prod-014',
    name: 'Coffee Pods Nespresso x50',
    sku: 'CON-CPN-014',
    description: 'Assorted Nespresso compatible coffee pods',
    categoryId: 'cat-005',
    category: mockCategories[4],
    price: 29.99,
    currentStock: 60,
    minimumStock: 40,
    unit: 'box',
    createdAt: '2024-02-20T11:00:00Z',
    updatedAt: '2024-03-17T08:00:00Z',
  },
  {
    id: 'prod-015',
    name: '27" 4K Monitor LG',
    sku: 'ELC-LGM-015',
    description: 'UHD IPS display with USB-C connectivity',
    categoryId: 'cat-001',
    category: mockCategories[0],
    price: 549.99,
    currentStock: 7,
    minimumStock: 4,
    unit: 'unit',
    createdAt: '2024-03-01T09:00:00Z',
    updatedAt: '2024-03-17T11:00:00Z',
  },
];

export const mockStockMovements: StockMovement[] = [
  {
    id: 'mov-001',
    productId: 'prod-001',
    type: 'IN',
    quantity: 5,
    previousStock: 7,
    newStock: 12,
    reason: 'Purchase order PO-2024-001',
    createdAt: '2024-03-10T14:30:00Z',
  },
  {
    id: 'mov-002',
    productId: 'prod-002',
    type: 'OUT',
    quantity: 7,
    previousStock: 10,
    newStock: 3,
    reason: 'Sales order SO-2024-045',
    createdAt: '2024-03-12T11:00:00Z',
  },
  {
    id: 'mov-003',
    productId: 'prod-003',
    type: 'OUT',
    quantity: 15,
    previousStock: 15,
    newStock: 0,
    reason: 'Sales order SO-2024-046',
    createdAt: '2024-03-15T09:00:00Z',
  },
  {
    id: 'mov-004',
    productId: 'prod-004',
    type: 'IN',
    quantity: 100,
    previousStock: 100,
    newStock: 200,
    reason: 'Purchase order PO-2024-002',
    createdAt: '2024-03-08T16:00:00Z',
  },
  {
    id: 'mov-005',
    productId: 'prod-010',
    type: 'OUT',
    quantity: 9,
    previousStock: 10,
    newStock: 1,
    reason: 'Sales order SO-2024-047',
    createdAt: '2024-03-13T11:00:00Z',
  },
];
