'use client';

import { useState, useEffect } from 'react';
import { StockAlert } from '@/types';

function formatDateTime(iso: string | null): string {
  if (!iso) return 'No movements';
  return new Date(iso).toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function StockBar({
  current,
  minimum,
}: {
  current: number;
  minimum: number;
}) {
  // Bar shows how full the stock is relative to minimum (capped at 100%)
  const pct = minimum > 0 ? Math.min((current / minimum) * 100, 100) : 0;
  const barClass =
    pct === 0
      ? 'stock-bar-fill stock-bar-fill--empty'
      : pct < 50
      ? 'stock-bar-fill stock-bar-fill--critical'
      : 'stock-bar-fill stock-bar-fill--warning';

  return (
    <div className="stock-bar" title={`${current} / ${minimum} minimum`}>
      <div className={barClass} style={{ width: `${pct}%` }} />
    </div>
  );
}

function SeverityBadge({ severity }: { severity: StockAlert['severity'] }) {
  return (
    <span
      className={`severity-badge severity-badge--${severity}`}
      aria-label={severity}
    >
      {severity === 'critical' ? '🔴 Critical' : '🟡 Warning'}
    </span>
  );
}

type SortField = 'severity' | 'deficit' | 'productName' | 'categoryName';
type SortDir = 'asc' | 'desc';

export default function AlertsClient() {
  const [alerts, setAlerts] = useState<StockAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [severityFilter, setSeverityFilter] = useState<
    'all' | 'critical' | 'warning'
  >('all');
  const [sortField, setSortField] = useState<SortField>('severity');
  const [sortDir, setSortDir] = useState<SortDir>('asc');

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch('/api/alerts')
      .then((r) => r.json())
      .then((json) => {
        if (json.success) setAlerts(json.data);
        else setError(json.error ?? 'Failed to load alerts');
      })
      .catch(() => setError('Network error — please try again'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = alerts.filter(
    (a) => severityFilter === 'all' || a.severity === severityFilter
  );

  const sorted = [...filtered].sort((a, b) => {
    let cmp = 0;
    switch (sortField) {
      case 'severity':
        cmp =
          a.severity === b.severity
            ? 0
            : a.severity === 'critical'
            ? -1
            : 1;
        break;
      case 'deficit':
        cmp = b.deficit - a.deficit;
        break;
      case 'productName':
        cmp = a.productName.localeCompare(b.productName);
        break;
      case 'categoryName':
        cmp = a.categoryName.localeCompare(b.categoryName);
        break;
    }
    return sortDir === 'asc' ? cmp : -cmp;
  });

  function toggleSort(field: SortField) {
    if (sortField === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  }

  function SortIndicator({ field }: { field: SortField }) {
    if (sortField !== field) return <span className="sort-indicator">↕</span>;
    return (
      <span className="sort-indicator sort-indicator--active">
        {sortDir === 'asc' ? '↑' : '↓'}
      </span>
    );
  }

  const criticalCount = alerts.filter((a) => a.severity === 'critical').length;
  const warningCount = alerts.filter((a) => a.severity === 'warning').length;

  return (
    <div className="page-content">
      {/* Summary cards */}
      <div className="alerts-summary">
        <div className="summary-card summary-card--critical">
          <div className="summary-card-icon">🔴</div>
          <div>
            <p className="summary-card-value">
              {loading ? '—' : criticalCount}
            </p>
            <p className="summary-card-label">Critical</p>
          </div>
        </div>
        <div className="summary-card summary-card--warning">
          <div className="summary-card-icon">🟡</div>
          <div>
            <p className="summary-card-value">
              {loading ? '—' : warningCount}
            </p>
            <p className="summary-card-label">Warning</p>
          </div>
        </div>
        <div className="summary-card summary-card--total">
          <div className="summary-card-icon">📊</div>
          <div>
            <p className="summary-card-value">
              {loading ? '—' : alerts.length}
            </p>
            <p className="summary-card-label">Total alerts</p>
          </div>
        </div>
      </div>

      {/* Severity filter tabs */}
      <div className="severity-tabs">
        {(['all', 'critical', 'warning'] as const).map((s) => (
          <button
            key={s}
            type="button"
            className={`severity-tab${severityFilter === s ? ' severity-tab--active' : ''}`}
            onClick={() => setSeverityFilter(s)}
          >
            {s === 'all'
              ? `All (${alerts.length})`
              : s === 'critical'
              ? `🔴 Critical (${criticalCount})`
              : `🟡 Warning (${warningCount})`}
          </button>
        ))}
      </div>

      {error && <div className="error-banner">{error}</div>}

      {loading ? (
        <div className="loading-state">
          <div className="spinner" />
          <p>Checking stock levels…</p>
        </div>
      ) : sorted.length === 0 ? (
        <div className="empty-state empty-state--success">
          <span className="empty-state-icon">✅</span>
          <p className="empty-state-title">All stock levels are healthy!</p>
          <p className="empty-state-sub">
            No products are below their minimum stock threshold.
          </p>
        </div>
      ) : (
        <>
          <div className="table-wrapper">
            <table className="data-table data-table--alerts">
              <thead>
                <tr>
                  <th>
                    <button
                      className="sort-btn"
                      onClick={() => toggleSort('severity')}
                    >
                      Severity <SortIndicator field="severity" />
                    </button>
                  </th>
                  <th>
                    <button
                      className="sort-btn"
                      onClick={() => toggleSort('productName')}
                    >
                      Product <SortIndicator field="productName" />
                    </button>
                  </th>
                  <th>
                    <button
                      className="sort-btn"
                      onClick={() => toggleSort('categoryName')}
                    >
                      Category <SortIndicator field="categoryName" />
                    </button>
                  </th>
                  <th>Current Stock</th>
                  <th>Min. Required</th>
                  <th>
                    <button
                      className="sort-btn"
                      onClick={() => toggleSort('deficit')}
                    >
                      Deficit <SortIndicator field="deficit" />
                    </button>
                  </th>
                  <th>Stock Level</th>
                  <th>Last Movement</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((alert) => (
                  <tr
                    key={alert.productId}
                    className={`row row--alert row--alert-${alert.severity}`}
                  >
                    <td>
                      <SeverityBadge severity={alert.severity} />
                    </td>
                    <td className="cell-product">
                      <span className="product-name">{alert.productName}</span>
                      <span className="product-sku">{alert.productSku}</span>
                    </td>
                    <td>
                      <span className="category-pill">
                        {alert.categoryName}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`stock-value stock-value--${alert.severity}`}
                      >
                        {alert.currentStock}
                      </span>
                    </td>
                    <td className="cell-muted">{alert.minimumStock}</td>
                    <td>
                      <span className="deficit-value">−{alert.deficit}</span>
                    </td>
                    <td className="cell-bar">
                      <StockBar
                        current={alert.currentStock}
                        minimum={alert.minimumStock}
                      />
                      <span className="bar-label">
                        {alert.minimumStock > 0
                          ? Math.round(
                              (alert.currentStock / alert.minimumStock) * 100
                            )
                          : 0}
                        %
                      </span>
                    </td>
                    <td className="cell-date">
                      {formatDateTime(alert.lastMovementAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="table-note">
            * Products are flagged when current stock falls below the configured
            minimum threshold. Reorder promptly to avoid stockouts.
          </p>
        </>
      )}
    </div>
  );
}
