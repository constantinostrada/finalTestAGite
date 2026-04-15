'use client';

import { useState, useMemo } from 'react';
import { Product, Category } from '@/lib/mockData';
import styles from './products.module.css';

interface ProductsClientProps {
  products: Product[];
  categories: Category[];
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(value);
}

function StockBadge({ current, minimum }: { current: number; minimum: number }) {
  if (current === 0) {
    return <span className={`${styles.badge} ${styles.badgeOutOfStock}`}>Out of Stock</span>;
  }
  if (current <= minimum) {
    return <span className={`${styles.badge} ${styles.badgeLowStock}`}>Low Stock</span>;
  }
  return <span className={`${styles.badge} ${styles.badgeInStock}`}>In Stock</span>;
}

export default function ProductsClient({ products, categories }: ProductsClientProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showLowStockOnly, setShowLowStockOnly] = useState(false);
  const [sortField, setSortField] = useState<keyof Product | ''>('');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const filtered = useMemo(() => {
    let result = [...products];

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q)
      );
    }

    if (selectedCategory) {
      result = result.filter((p) => p.categoryId === selectedCategory);
    }

    if (showLowStockOnly) {
      result = result.filter((p) => p.currentStock <= p.minimumStock);
    }

    if (sortField) {
      result.sort((a, b) => {
        const av = a[sortField];
        const bv = b[sortField];
        if (typeof av === 'number' && typeof bv === 'number') {
          return sortDir === 'asc' ? av - bv : bv - av;
        }
        const as = String(av).toLowerCase();
        const bs = String(bv).toLowerCase();
        if (as < bs) return sortDir === 'asc' ? -1 : 1;
        if (as > bs) return sortDir === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [products, search, selectedCategory, showLowStockOnly, sortField, sortDir]);

  // Stats
  const totalProducts = products.length;
  const totalInventoryValue = products.reduce(
    (sum, p) => sum + p.price * p.currentStock,
    0
  );
  const lowStockCount = products.filter(
    (p) => p.currentStock <= p.minimumStock
  ).length;

  function handleSort(field: keyof Product) {
    if (sortField === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  }

  function SortIcon({ field }: { field: keyof Product }) {
    if (sortField !== field) {
      return <span className={styles.sortIcon}>↕</span>;
    }
    return (
      <span className={`${styles.sortIcon} ${styles.sortIconActive}`}>
        {sortDir === 'asc' ? '↑' : '↓'}
      </span>
    );
  }

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.headerTitle}>
            <div className={styles.logoMark}>
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <rect width="28" height="28" rx="8" fill="#0f172a" />
                <rect x="6" y="6" width="7" height="7" rx="1.5" fill="#38bdf8" />
                <rect x="15" y="6" width="7" height="7" rx="1.5" fill="#38bdf8" opacity="0.5" />
                <rect x="6" y="15" width="7" height="7" rx="1.5" fill="#38bdf8" opacity="0.5" />
                <rect x="15" y="15" width="7" height="7" rx="1.5" fill="#38bdf8" />
              </svg>
            </div>
            <div>
              <h1 className={styles.title}>Product Inventory</h1>
              <p className={styles.subtitle}>Manage and monitor your stock levels</p>
            </div>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        {/* Stats Cards */}
        <section className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statIconWrap} data-color="blue">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M3 3h14v14H3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M7 7h6M7 10h6M7 13h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <div className={styles.statContent}>
              <span className={styles.statLabel}>Total Products</span>
              <span className={styles.statValue}>{totalProducts}</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIconWrap} data-color="green">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
                <path d="M10 6v4l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <div className={styles.statContent}>
              <span className={styles.statLabel}>Total Inventory Value</span>
              <span className={styles.statValue}>{formatCurrency(totalInventoryValue)}</span>
            </div>
          </div>

          <div className={`${styles.statCard} ${lowStockCount > 0 ? styles.statCardAlert : ''}`}>
            <div className={styles.statIconWrap} data-color="red">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 3L2 17h16L10 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M10 9v4M10 14.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <div className={styles.statContent}>
              <span className={styles.statLabel}>Below Minimum Stock</span>
              <span className={`${styles.statValue} ${lowStockCount > 0 ? styles.statValueAlert : ''}`}>
                {lowStockCount}
              </span>
            </div>
            {lowStockCount > 0 && (
              <span className={styles.statAlertPill}>Action required</span>
            )}
          </div>
        </section>

        {/* Filters */}
        <section className={styles.filtersBar}>
          <div className={styles.searchWrap}>
            <svg className={styles.searchIcon} width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Search by name or SKU…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button className={styles.clearBtn} onClick={() => setSearch('')} aria-label="Clear search">
                ×
              </button>
            )}
          </div>

          <select
            className={styles.select}
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>

          <label className={styles.toggleLabel}>
            <input
              type="checkbox"
              className={styles.toggleCheckbox}
              checked={showLowStockOnly}
              onChange={(e) => setShowLowStockOnly(e.target.checked)}
            />
            <span className={styles.toggleTrack}>
              <span className={styles.toggleThumb} />
            </span>
            <span className={styles.toggleText}>Low stock only</span>
          </label>
        </section>

        {/* Results count */}
        <div className={styles.resultsBar}>
          <span className={styles.resultsCount}>
            {filtered.length === products.length
              ? `${products.length} products`
              : `${filtered.length} of ${products.length} products`}
          </span>
          {(search || selectedCategory || showLowStockOnly) && (
            <button
              className={styles.clearFiltersBtn}
              onClick={() => {
                setSearch('');
                setSelectedCategory('');
                setShowLowStockOnly(false);
              }}
            >
              Clear all filters
            </button>
          )}
        </div>

        {/* Table */}
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead className={styles.thead}>
              <tr>
                <th className={styles.th} onClick={() => handleSort('name')}>
                  <span className={styles.thContent}>
                    Name <SortIcon field="name" />
                  </span>
                </th>
                <th className={styles.th} onClick={() => handleSort('sku')}>
                  <span className={styles.thContent}>
                    SKU <SortIcon field="sku" />
                  </span>
                </th>
                <th className={styles.th}>
                  <span className={styles.thContent}>Category</span>
                </th>
                <th className={styles.th} onClick={() => handleSort('currentStock')}>
                  <span className={styles.thContent}>
                    Stock <SortIcon field="currentStock" />
                  </span>
                </th>
                <th className={styles.th} onClick={() => handleSort('price')}>
                  <span className={styles.thContent}>
                    Price <SortIcon field="price" />
                  </span>
                </th>
                <th className={styles.th}>
                  <span className={styles.thContent}>Status</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className={styles.emptyRow}>
                    <div className={styles.emptyState}>
                      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className={styles.emptyIcon}>
                        <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M14 20h12M20 14v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                      <p className={styles.emptyText}>No products match your filters</p>
                      <p className={styles.emptySubtext}>Try adjusting your search or filter criteria</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((product) => {
                  const isLow = product.currentStock <= product.minimumStock;
                  return (
                    <tr
                      key={product.id}
                      className={`${styles.tr} ${isLow ? styles.trAlert : ''}`}
                    >
                      <td className={styles.td}>
                        <div className={styles.productName}>{product.name}</div>
                        <div className={styles.productUnit}>{product.unit}</div>
                      </td>
                      <td className={styles.td}>
                        <code className={styles.skuCode}>{product.sku}</code>
                      </td>
                      <td className={styles.td}>
                        <span className={styles.categoryChip}>
                          {product.category.name}
                        </span>
                      </td>
                      <td className={styles.td}>
                        <div className={styles.stockCell}>
                          <span className={`${styles.stockNum} ${isLow ? styles.stockNumLow : ''}`}>
                            {product.currentStock}
                          </span>
                          <span className={styles.stockMin}>min {product.minimumStock}</span>
                        </div>
                      </td>
                      <td className={styles.td}>
                        <span className={styles.price}>{formatCurrency(product.price)}</span>
                      </td>
                      <td className={styles.td}>
                        <StockBadge
                          current={product.currentStock}
                          minimum={product.minimumStock}
                        />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
