import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'StockTrack — Inventory Management',
  description: 'Real-time inventory management, stock movements and alerts.',
};

export default function Home() {
  return (
    <main className="container">
      <div className="hero">
        <h1>📦 StockTrack</h1>
        <p>Real-time inventory management — movements, alerts and insights.</p>
        <div className="features">
          <div className="feature-card">
            <h3>📋 Movement History</h3>
            <p>
              Full audit trail of every stock entry, exit and adjustment with
              powerful filtering by product, type and date range.
            </p>
          </div>
          <div className="feature-card">
            <h3>🚨 Stock Alerts</h3>
            <p>
              Instant visibility into products below their minimum threshold,
              sorted by severity so you can act fast.
            </p>
          </div>
          <div className="feature-card">
            <h3>⚡ Next.js 14</h3>
            <p>
              App Router, Server Components and TypeScript — fast, type-safe and
              production-ready.
            </p>
          </div>
        </div>
        <div className="actions">
          <Link href="/movements" className="button">
            View Movements
          </Link>
          <Link href="/alerts" className="button secondary">
            View Alerts
          </Link>
        </div>
      </div>
    </main>
  );
}
