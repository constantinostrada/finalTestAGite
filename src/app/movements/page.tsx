import type { Metadata } from 'next';
import MovementsClient from './MovementsClient';

export const metadata: Metadata = {
  title: 'Stock Movements — StockTrack',
  description:
    'Full history of stock entries, exits and adjustments with filtering by product, type and date.',
};

export default function MovementsPage() {
  return (
    <div className="page-wrapper">
      <header className="page-header">
        <div className="page-header-icon">📋</div>
        <div>
          <h1 className="page-title">Stock Movements</h1>
          <p className="page-subtitle">
            Complete history of all inventory entries, exits and adjustments.
          </p>
        </div>
      </header>
      <MovementsClient />
    </div>
  );
}
