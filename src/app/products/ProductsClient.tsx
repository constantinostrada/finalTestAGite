'use client';

import React, { useState, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui';
import { StockModal } from '@/components/products/StockModal';
import { Category, Product, StockMovement } from '@/types';

interface ProductsClientProps {
  initialProducts: Product[];
  categories: Category[];
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
  }).format(price);
}

export function ProductsClient({ initialProducts, categories }: ProductsClientProps) {
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterActive, setFilterActive] = useState('');
  const [stockModalProduct, setStockModalProduct] = useState<Product | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.sku.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = !filterCategory || p.categoryId === filterCategory;
      const matchesActive =
        filterActive === '' ||
        (filterActive === 'true' ? p.isActive : !p.isActive);
      return matchesSearch && matchesCategory && matchesActive;
    });
  }, [products, search, filterCategory, filterActive]);

  const handleStockSuccess = useCallback(
    (updatedProduct: Product, _movement: StockMovement) => {
      setProducts((prev) =>
        prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
      );
      setStockModalProduct(null);
    },
    []
  );

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
      }
    } finally {
      setDeletingId(null);
      setDeleteConfirmId(null);
    }
  };

  const getCategoryName = (categoryId: string) =>
    categories.find((c) => c.id === categoryId)?.name ?? '—';

  const stats = useMemo(() => {
    const total = products.length;
    const active = products.filter((p) => p.isActive).length;
    const lowStock = products.filter((p) => p.stock > 0 && p.stock < 10).length;
    const outOfStock = products.filter((p) => p.stock === 0).length;
    return { total, active, lowStock, outOfStock };
  }, [products]);

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">Productos</h1>
          <p className="page-subtitle">Gestiona tu catálogo de productos e inventario</p>
        </div>
        <Link href="/products/new">
          <Button variant="primary">
            <svg
              width="16"
              height="16"
              viewBox="0 0 20 20"
              fill="currentColor"
              style={{ marginRight: 6 }}
            >
              <path
                fillRule="evenodd"
                d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                clipRule="evenodd"
              />
            </svg>
            Nuevo producto
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-card stat-card--success">
          <span className="stat-value">{stats.active}</span>
          <span className="stat-label">Activos</span>
        </div>
        <div className="stat-card stat-card--warning">
          <span className="stat-value">{stats.lowStock}</span>
          <span className="stat-label">Stock bajo</span>
        </div>
        <div className="stat-card stat-card--danger">
          <span className="stat-value">{stats.outOfStock}</span>
          <span className="stat-label">Sin stock</span>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <div className="search-wrapper">
          <svg
            className="search-icon"
            width="16"
            height="16"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
              clipRule="evenodd"
            />
          </svg>
          <input
            type="text"
            placeholder="Buscar por nombre o SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch('')}>
              ×
            </button>
          )}
        </div>

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="filter-select"
        >
          <option value="">Todas las categorías</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={filterActive}
          onChange={(e) => setFilterActive(e.target.value)}
          className="filter-select"
        >
          <option value="">Todos los estados</option>
          <option value="true">Activos</option>
          <option value="false">Inactivos</option>
        </select>
      </div>

      {/* Results count */}
      {(search || filterCategory || filterActive) && (
        <p className="results-count">
          {filtered.length} resultado{filtered.length !== 1 ? 's' : ''}
          {search && ` para "${search}"`}
        </p>
      )}

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
            />
          </svg>
          <h3>Sin productos</h3>
          <p>
            {search || filterCategory || filterActive
              ? 'No hay productos que coincidan con los filtros aplicados'
              : 'Aún no hay productos. ¡Crea el primero!'}
          </p>
          {!search && !filterCategory && !filterActive && (
            <Link href="/products/new">
              <Button variant="primary" size="sm">
                Crear producto
              </Button>
            </Link>
          )}
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Producto</th>
                <th>SKU</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="product-cell">
                      <div className="product-avatar">
                        {product.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="product-name">{product.name}</p>
                        {product.description && (
                          <p className="product-desc">{product.description}</p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="sku-badge">{product.sku}</span>
                  </td>
                  <td>{getCategoryName(product.categoryId)}</td>
                  <td className="price-cell">{formatPrice(product.price)}</td>
                  <td>
                    <span
                      className={`stock-chip ${
                        product.stock === 0
                          ? 'stock-chip--zero'
                          : product.stock < 10
                          ? 'stock-chip--low'
                          : 'stock-chip--ok'
                      }`}
                    >
                      {product.stock === 0
                        ? '✕ Sin stock'
                        : product.stock < 10
                        ? `⚠ ${product.stock}`
                        : product.stock}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        product.isActive ? 'badge--active' : 'badge--inactive'
                      }`}
                    >
                      {product.isActive ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td>
                    <div className="action-btns">
                      <button
                        className="action-btn action-btn--stock"
                        title="Gestionar stock"
                        onClick={() => setStockModalProduct(product)}
                      >
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                        </svg>
                        Stock
                      </button>
                      <Link href={`/products/${product.id}/edit`}>
                        <button className="action-btn action-btn--edit" title="Editar producto">
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                            <path
                              fillRule="evenodd"
                              d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"
                              clipRule="evenodd"
                            />
                          </svg>
                          Editar
                        </button>
                      </Link>
                      {deleteConfirmId === product.id ? (
                        <div className="delete-confirm">
                          <span>¿Confirmar?</span>
                          <button
                            className="action-btn action-btn--danger"
                            onClick={() => handleDelete(product.id)}
                            disabled={deletingId === product.id}
                          >
                            {deletingId === product.id ? '...' : 'Sí'}
                          </button>
                          <button
                            className="action-btn"
                            onClick={() => setDeleteConfirmId(null)}
                          >
                            No
                          </button>
                        </div>
                      ) : (
                        <button
                          className="action-btn action-btn--delete"
                          title="Eliminar producto"
                          onClick={() => setDeleteConfirmId(product.id)}
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                              clipRule="evenodd"
                            />
                          </svg>
                          Eliminar
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Stock modal */}
      {stockModalProduct && (
        <StockModal
          product={stockModalProduct}
          isOpen={!!stockModalProduct}
          onClose={() => setStockModalProduct(null)}
          onSuccess={handleStockSuccess}
        />
      )}
    </div>
  );
}
