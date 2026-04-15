'use client';

import React from 'react';
import { StockMovement } from '@/types';

interface StockHistoryTableProps {
  movements: StockMovement[];
}

function formatDate(isoString: string): string {
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(isoString));
}

export function StockHistoryTable({ movements }: StockHistoryTableProps) {
  if (movements.length === 0) {
    return (
      <div className="empty-state empty-state--sm">
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
        <p>Sin movimientos registrados</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Tipo</th>
            <th>Cantidad</th>
            <th>Stock anterior</th>
            <th>Stock nuevo</th>
            <th>Motivo</th>
          </tr>
        </thead>
        <tbody>
          {movements.map((m) => (
            <tr key={m.id}>
              <td className="table-date">{formatDate(m.createdAt)}</td>
              <td>
                <span
                  className={`badge ${
                    m.type === 'entrada' ? 'badge--entrada' : 'badge--salida'
                  }`}
                >
                  {m.type === 'entrada' ? '▲ Entrada' : '▼ Salida'}
                </span>
              </td>
              <td className="table-qty">
                <span
                  className={m.type === 'entrada' ? 'qty-entrada' : 'qty-salida'}
                >
                  {m.type === 'entrada' ? '+' : '-'}
                  {m.quantity}
                </span>
              </td>
              <td className="table-stock">{m.previousStock}</td>
              <td className="table-stock">{m.newStock}</td>
              <td className="table-reason">{m.reason}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
