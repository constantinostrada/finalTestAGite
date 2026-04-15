'use client';

import React, { useState, useCallback } from 'react';
import { Modal, Button, Input, Select } from '@/components/ui';
import {
  Product,
  StockMovement,
  StockMovementFormData,
  StockMovementFormErrors,
} from '@/types';

interface StockModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (updatedProduct: Product, movement: StockMovement) => void;
}

const REASON_PRESETS = [
  { value: '', label: 'Escribe un motivo...' },
  { value: 'Compra de inventario', label: 'Compra de inventario' },
  { value: 'Devolución de cliente', label: 'Devolución de cliente' },
  { value: 'Reposición de stock', label: 'Reposición de stock' },
  { value: 'Ajuste de inventario', label: 'Ajuste de inventario' },
  { value: 'Ventas online', label: 'Ventas online' },
  { value: 'Ventas en tienda', label: 'Ventas en tienda' },
  { value: 'Producto dañado', label: 'Producto dañado' },
  { value: 'Pérdida o robo', label: 'Pérdida o robo' },
  { value: 'Otro', label: 'Otro' },
];

function validateStockForm(
  data: StockMovementFormData
): StockMovementFormErrors {
  const errors: StockMovementFormErrors = {};

  if (!data.type) {
    errors.type = 'El tipo de movimiento es obligatorio';
  }

  const qty = Number(data.quantity);
  if (data.quantity === '' || data.quantity === undefined) {
    errors.quantity = 'La cantidad es obligatoria';
  } else if (isNaN(qty) || qty <= 0 || !Number.isInteger(qty)) {
    errors.quantity = 'La cantidad debe ser un número entero mayor que 0';
  }

  if (!data.reason.trim()) {
    errors.reason = 'El motivo es obligatorio';
  }

  return errors;
}

export function StockModal({ product, isOpen, onClose, onSuccess }: StockModalProps) {
  const [formData, setFormData] = useState<StockMovementFormData>({
    type: 'entrada',
    quantity: '',
    reason: '',
  });
  const [customReason, setCustomReason] = useState(false);
  const [errors, setErrors] = useState<StockMovementFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const reset = useCallback(() => {
    setFormData({ type: 'entrada', quantity: '', reason: '' });
    setCustomReason(false);
    setErrors({});
    setServerError(null);
    setIsSubmitting(false);
  }, []);

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleChange = useCallback(
    (field: keyof StockMovementFormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    },
    [errors]
  );

  const handleReasonSelect = (value: string) => {
    if (value === 'Otro') {
      setCustomReason(true);
      handleChange('reason', '');
    } else {
      setCustomReason(false);
      handleChange('reason', value);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const validationErrors = validateStockForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`/api/products/${product.id}/stock`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: formData.type,
          quantity: Number(formData.quantity),
          reason: formData.reason.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setServerError(result.error ?? 'Error desconocido');
        return;
      }

      onSuccess(result.data.product, result.data.movement);
      reset();
    } catch {
      setServerError('Error de conexión. Inténtalo de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isEntrada = formData.type === 'entrada';
  const newStockPreview =
    formData.quantity !== '' && !isNaN(Number(formData.quantity))
      ? isEntrada
        ? product.stock + Number(formData.quantity)
        : product.stock - Number(formData.quantity)
      : null;

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Registrar movimiento de stock" size="md">
      {/* Product info banner */}
      <div className="stock-modal-info">
        <div className="stock-modal-info-row">
          <span className="stock-modal-info-label">Producto</span>
          <span className="stock-modal-info-value">{product.name}</span>
        </div>
        <div className="stock-modal-info-row">
          <span className="stock-modal-info-label">SKU</span>
          <span className="stock-modal-info-sku">{product.sku}</span>
        </div>
        <div className="stock-modal-info-row">
          <span className="stock-modal-info-label">Stock actual</span>
          <span
            className={`stock-modal-info-stock ${
              product.stock === 0
                ? 'stock-zero'
                : product.stock < 10
                ? 'stock-low'
                : 'stock-ok'
            }`}
          >
            {product.stock} unidades
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        {serverError && (
          <div className="form-server-error" role="alert">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            {serverError}
          </div>
        )}

        {/* Movement type selector */}
        <div className="stock-type-selector">
          <button
            type="button"
            className={`stock-type-btn ${isEntrada ? 'stock-type-btn--entrada' : ''}`}
            onClick={() => handleChange('type', 'entrada')}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                clipRule="evenodd"
              />
            </svg>
            Entrada
          </button>
          <button
            type="button"
            className={`stock-type-btn ${!isEntrada ? 'stock-type-btn--salida' : ''}`}
            onClick={() => handleChange('type', 'salida')}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                clipRule="evenodd"
              />
            </svg>
            Salida
          </button>
        </div>
        {errors.type && <p className="input-error">{errors.type}</p>}

        <div className="stock-form-fields">
          <Input
            label="Cantidad"
            type="number"
            value={formData.quantity}
            onChange={(e) => handleChange('quantity', e.target.value)}
            error={errors.quantity}
            placeholder="0"
            min="1"
            step="1"
            required
          />

          {/* Stock preview */}
          {newStockPreview !== null && (
            <div
              className={`stock-preview ${
                newStockPreview < 0
                  ? 'stock-preview--invalid'
                  : isEntrada
                  ? 'stock-preview--entrada'
                  : 'stock-preview--salida'
              }`}
            >
              <span>Stock resultante:</span>
              <strong>
                {newStockPreview < 0 ? '⚠ Stock insuficiente' : `${newStockPreview} unidades`}
              </strong>
            </div>
          )}

          {!customReason ? (
            <div className="input-field">
              <label className="input-label">
                Motivo <span className="input-required">*</span>
              </label>
              <select
                className={`input-control ${errors.reason ? 'input-control--error' : ''}`}
                value={formData.reason}
                onChange={(e) => handleReasonSelect(e.target.value)}
              >
                {REASON_PRESETS.map((r) => (
                  <option key={r.value} value={r.value} disabled={r.value === ''}>
                    {r.label}
                  </option>
                ))}
              </select>
              {errors.reason && <p className="input-error">{errors.reason}</p>}
            </div>
          ) : (
            <div className="input-field">
              <Input
                label="Motivo personalizado"
                value={formData.reason}
                onChange={(e) => handleChange('reason', e.target.value)}
                error={errors.reason}
                placeholder="Describe el motivo del movimiento"
                required
              />
              <button
                type="button"
                className="reason-back-btn"
                onClick={() => {
                  setCustomReason(false);
                  handleChange('reason', '');
                }}
              >
                ← Seleccionar de la lista
              </button>
            </div>
          )}
        </div>

        <div className="modal-form-actions">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="primary"
            disabled={isSubmitting || (newStockPreview !== null && newStockPreview < 0)}
            className={isEntrada ? 'btn-entrada' : 'btn-salida'}
          >
            {isSubmitting ? (
              <>
                <span className="btn-spinner" />
                Registrando...
              </>
            ) : isEntrada ? (
              'Registrar entrada'
            ) : (
              'Registrar salida'
            )}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
