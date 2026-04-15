import type { Metadata } from 'next';
import AlertsClient from './AlertsClient';

export const metadata: Metadata = {
  title: 'Stock Alerts — StockTrack',
  description:
    'Products currently below their minimum stock threshold that require immediate attention.',
};

export default function AlertsPage() {
  return (
    <div className="page-wrapper">
      <header className="page-header">
        <div className="page-header-icon">🚨</div>
        <div>
          <h1 className="page-title">Stock Alerts</h1>
          <p className="page-subtitle">
            Products below their configured minimum stock level — action
            required.
          </p>
        </div>
      </header>
      <AlertsClient />
    </div>
  );
}
