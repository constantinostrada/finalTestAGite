'use client';

import React, { useState, useCallback } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui';
import { StockModal } from '@/components/products/StockModal';
import { StockHistoryTable } from '@/components/products/StockHistoryTable';
import { Product, StockMovement } from '@/types';

interface StockPageClientProps {
  initialProduct: Product;
  initialMovements: StockMovement[];
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
  }).format(price);
}

export function StockPageClient({
  initialProduct,
  initialMovements,
}: StockPageClientProps) {
  const [product, setProduct] = useState<Product>(initialProduct);
  const [movements, setMovements] = useState<StockMovement[]>(initialMovements);
  const [modalOpen, setModalOpen] = useState(false);

  const handleStockSuccess = useCallback(
    (updatedProduct: Product, movement: StockMovement) => {
      setProduct(updatedProduct);
      setMovements((prev) => [movement, ...prev]);
      setModalOpen(false);
    },
    []
  );

  const totalEntradas = movements
    .filter((m) => m.type === 'entrada')
    .reduce((sum, m) => sum + m.quantity, 0);

  const totalSalidas = movements
    .filter((m) => m.type === 'salida')
    .reduce((sum, m) => sum + m.quantity, 0);

  return (
    <>
      {/* Product summary card */}
      <div className="stock-page-summary">
        <div className="stock-summary-info">
          <div className="product-avatar product-avatar--lg">
            {product.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="stock-summary-name">{product.name}</h2>
            <div className="stock-summary-meta">
              <span className="sku-badge">{product.sku}</span>
              <span className="stock-summary-price">{formatPrice(product.price)}</span>
              <span
                className={`badge ${product.isActive ? 'badge--active' : 'badge--inactive'}`}
              >
                {product.isActive ? 'Activo' : 'Inactivo'}
              </span>
            </div>
            {product.description && (
              <p className="stock-summary-desc">{product.description}</p>
            )}
          </div>
        </div>

        <div className="stock-summary-stats">
          <div className="summary-stat">
            <span
              className={`summary-stat-value ${
                product.stock === 0
                  ? 'stock-zero'
                  : product.stock < 10
                  ? 'stock-low'
                  : 'stock-ok'
              }`}
            >
              {product.stock}
            </span>
            <span className="summary-stat-label">Stock actual</span>
          </div>
          <div className="summary-stat">
            <span className="summary-stat-value qty-entrada">+{totalEntradas}</span>
            <span className="summary-stat-label">Total entradas</span>
          </div>
          <div className="summary-stat">
            <span className="summary-stat-value qty-salida">−{totalSalidas}</span>
            <span className="summary-stat-label">Total salidas</span>
          </div>
          <div className="summary-stat">
            <span className="summary-stat-value">{movements.length}</span>
            <span className="summary-stat-label">Movimientos</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="stock-actions-bar">
        <h2 className="section-title">Historial de movimientos</h2>
        <div className="stock-actions-buttons">
          <Link href={`/products/${product.id}/edit`}>
            <Button variant="outline" size="sm">
              <svg
                width="14"
                height="14"
                viewBox="0 0 20 20"
                fill="currentColor"
                style={{ marginRight: 5 }}
              >
                <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                <path
                  fillRule="evenodd"
                  d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"
                  clipRule="evenodd"
                />
              </svg>
              Editar producto
            </Button>
          </Link>
          <Button variant="primary" size="sm" onClick={() => setModalOpen(true)}>
            <svg
              width="14"
              height="14"
              viewBox="0 0 20 20"
              fill="currentColor"
              style={{ marginRight: 5 }}
            >
              <path
                fillRule="evenodd"
                d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                clipRule="evenodd"
              />
            </svg>
            Registrar movimiento
          </Button>
        </div>
      </div>

      <StockHistoryTable movements={movements} />

      <StockModal
        product={product}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={handleStockSuccess}
      />
    </>
  );
}
