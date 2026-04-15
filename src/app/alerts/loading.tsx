export default function AlertsLoading() {
  return (
    <div className="page-wrapper">
      <header className="page-header">
        <div className="page-header-icon skeleton-icon" />
        <div>
          <div className="skeleton skeleton-title" />
          <div className="skeleton skeleton-sub" />
        </div>
      </header>
      <div className="loading-state">
        <div className="spinner" />
        <p>Checking stock levels…</p>
      </div>
    </div>
  );
}
