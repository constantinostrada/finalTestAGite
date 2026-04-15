export default function MovementsLoading() {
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
        <p>Loading movements…</p>
      </div>
    </div>
  );
}
