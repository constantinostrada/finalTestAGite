import React from 'react';
import Link from 'next/link';

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-layout">
      <nav className="app-nav">
        <div className="nav-brand">
          <Link href="/" className="nav-logo">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <span>Inventario</span>
          </Link>
        </div>
        <div className="nav-links">
          <Link href="/products" className="nav-link">
            Productos
          </Link>
        </div>
      </nav>
      <main className="app-main">{children}</main>
    </div>
  );
}
