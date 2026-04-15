export default function ProductsLoading() {
  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <div className="skeleton skeleton-title" />
          <div className="skeleton skeleton-subtitle" />
        </div>
        <div className="skeleton skeleton-btn" />
      </div>
      <div className="stats-row">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="stat-card">
            <div className="skeleton skeleton-stat-val" />
            <div className="skeleton skeleton-stat-label" />
          </div>
        ))}
      </div>
      <div className="skeleton skeleton-filters" />
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              {['Producto', 'SKU', 'Categoría', 'Precio', 'Stock', 'Estado', 'Acciones'].map(
                (h) => (
                  <th key={h}>{h}</th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4, 5].map((i) => (
              <tr key={i}>
                {[1, 2, 3, 4, 5, 6, 7].map((j) => (
                  <td key={j}>
                    <div className="skeleton skeleton-cell" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
