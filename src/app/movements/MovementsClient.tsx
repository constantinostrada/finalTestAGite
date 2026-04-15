'use client';

import { useState, useEffect, useCallback } from 'react';
import { StockMovement, Product, MovementType, MovementFilters } from '@/types';

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function MovementTypeBadge({ type }: { type: MovementType }) {
  const config: Record<MovementType, { label: string; className: string }> = {
    entry: { label: '▲ Entry', className: 'badge badge--entry' },
    exit: { label: '▼ Exit', className: 'badge badge--exit' },
    adjustment: { label: '⇄ Adjustment', className: 'badge badge--adjustment' },
  };
  const { label, className } = config[type];
  return <span className={className}>{label}</span>;
}

function QuantityCell({
  type,
  quantity,
}: {
  type: MovementType;
  quantity: number;
}) {
  if (type === 'adjustment') {
    const sign = quantity >= 0 ? '+' : '';
    return (
      <span className={`qty qty--${quantity >= 0 ? 'pos' : 'neg'}`}>
        {sign}
        {quantity}
      </span>
    );
  }
  return (
    <span className={`qty qty--${type === 'entry' ? 'pos' : 'neg'}`}>
      {type === 'entry' ? '+' : '-'}
      {Math.abs(quantity)}
    </span>
  );
}

// ─── Filter Bar ───────────────────────────────────────────────────────────────

interface FilterBarProps {
  products: Product[];
  filters: MovementFilters;
  onChange: (f: MovementFilters) => void;
  onReset: () => void;
}

function FilterBar({ products, filters, onChange, onReset }: FilterBarProps) {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label className="filter-label" htmlFor="filter-product">
          Product
        </label>
        <select
          id="filter-product"
          className="filter-select"
          value={filters.productId ?? ''}
          onChange={(e) =>
            onChange({ ...filters, productId: e.target.value || undefined })
          }
        >
          <option value="">All products</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label" htmlFor="filter-type">
          Type
        </label>
        <select
          id="filter-type"
          className="filter-select"
          value={filters.type ?? ''}
          onChange={(e) =>
            onChange({
              ...filters,
              type: (e.target.value as MovementType) || undefined,
            })
          }
        >
          <option value="">All types</option>
          <option value="entry">Entry</option>
          <option value="exit">Exit</option>
          <option value="adjustment">Adjustment</option>
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label" htmlFor="filter-date-from">
          From
        </label>
        <input
          id="filter-date-from"
          type="date"
          className="filter-input"
          value={filters.dateFrom ?? ''}
          onChange={(e) =>
            onChange({ ...filters, dateFrom: e.target.value || undefined })
          }
        />
      </div>

      <div className="filter-group">
        <label className="filter-label" htmlFor="filter-date-to">
          To
        </label>
        <input
          id="filter-date-to"
          type="date"
          className="filter-input"
          value={filters.dateTo ?? ''}
          onChange={(e) =>
            onChange({ ...filters, dateTo: e.target.value || undefined })
          }
        />
      </div>

      <button className="filter-reset-btn" onClick={onReset} type="button">
        ✕ Reset
      </button>
    </div>
  );
}

// ─── Main Client Component ────────────────────────────────────────────────────

const EMPTY_FILTERS: MovementFilters = {
  productId: undefined,
  type: undefined,
  dateFrom: undefined,
  dateTo: undefined,
};

export default function MovementsClient() {
  const [movements, setMovements] = useState<StockMovement[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [filters, setFilters] = useState<MovementFilters>(EMPTY_FILTERS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch products for the filter dropdown (once)
  useEffect(() => {
    fetch('/api/products')
      .then((r) => r.json())
      .then((json) => {
        if (json.success) setProducts(json.data);
      })
      .catch(() => {/* non-critical */});
  }, []);

  const fetchMovements = useCallback(async (f: MovementFilters) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (f.productId) params.set('productId', f.productId);
      if (f.type) params.set('type', f.type);
      if (f.dateFrom) params.set('dateFrom', f.dateFrom);
      if (f.dateTo) params.set('dateTo', f.dateTo);

      const res = await fetch(`/api/movements?${params.toString()}`);
      const json = await res.json();
      if (json.success) {
        setMovements(json.data);
      } else {
        setError(json.error ?? 'Failed to load movements');
      }
    } catch {
      setError('Network error — please try again');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMovements(filters);
  }, [filters, fetchMovements]);

  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  return (
    <div className="page-content">
      {/* Stats strip */}
      <div className="stats-strip">
        <div className="stat-chip">
          <span className="stat-chip-value">
            {loading ? '—' : movements.length}
          </span>
          <span className="stat-chip-label">
            {activeFilterCount > 0 ? 'Matching' : 'Total'} movements
          </span>
        </div>
        <div className="stat-chip">
          <span className="stat-chip-value stat-chip-value--entry">
            {loading
              ? '—'
              : movements.filter((m) => m.type === 'entry').length}
          </span>
          <span className="stat-chip-label">Entries</span>
        </div>
        <div className="stat-chip">
          <span className="stat-chip-value stat-chip-value--exit">
            {loading ? '—' : movements.filter((m) => m.type === 'exit').length}
          </span>
          <span className="stat-chip-label">Exits</span>
        </div>
        <div className="stat-chip">
          <span className="stat-chip-value stat-chip-value--adj">
            {loading
              ? '—'
              : movements.filter((m) => m.type === 'adjustment').length}
          </span>
          <span className="stat-chip-label">Adjustments</span>
        </div>
      </div>

      {/* Filters */}
      <FilterBar
        products={products}
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(EMPTY_FILTERS)}
      />

      {/* Table */}
      {error && <div className="error-banner">{error}</div>}

      {loading ? (
        <div className="loading-state">
          <div className="spinner" />
          <p>Loading movements…</p>
        </div>
      ) : movements.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state-icon">🔍</span>
          <p className="empty-state-title">No movements found</p>
          <p className="empty-state-sub">
            Try adjusting your filters to see results.
          </p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date &amp; Time</th>
                <th>Product</th>
                <th>Type</th>
                <th>Qty</th>
                <th>Stock Before → After</th>
                <th>Reason</th>
                <th>User</th>
              </tr>
            </thead>
            <tbody>
              {movements.map((m) => (
                <tr key={m.id} className={`row row--${m.type}`}>
                  <td className="cell-date">{formatDateTime(m.createdAt)}</td>
                  <td className="cell-product">
                    <span className="product-name">{m.productName}</span>
                    <span className="product-sku">{m.productSku}</span>
                  </td>
                  <td>
                    <MovementTypeBadge type={m.type} />
                  </td>
                  <td>
                    <QuantityCell type={m.type} quantity={m.quantity} />
                  </td>
                  <td className="cell-stock">
                    <span className="stock-prev">{m.previousStock}</span>
                    <span className="stock-arrow">→</span>
                    <span className="stock-new">{m.newStock}</span>
                  </td>
                  <td className="cell-reason">{m.reason}</td>
                  <td className="cell-user">
                    <span className="user-avatar">
                      {m.userName.charAt(0)}
                    </span>
                    {m.userName}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
