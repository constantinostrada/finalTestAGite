'use client';

import React, { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Input, Select, Textarea, Toggle } from '@/components/ui';
import { Category, Product, ProductFormData, ProductFormErrors } from '@/types';

interface ProductFormProps {
  product?: Product;
  categories: Category[];
  mode: 'create' | 'edit';
}

function validateForm(data: ProductFormData): ProductFormErrors {
  const errors: ProductFormErrors = {};

  if (!data.name.trim()) {
    errors.name = 'El nombre es obligatorio';
  } else if (data.name.trim().length < 2) {
    errors.name = 'El nombre debe tener al menos 2 caracteres';
  }

  if (!data.sku.trim()) {
    errors.sku = 'El SKU es obligatorio';
  } else if (!/^[A-Za-z0-9-_]+$/.test(data.sku.trim())) {
    errors.sku = 'El SKU solo puede contener letras, números, guiones y guiones bajos';
  }

  if (data.price === '' || data.price === undefined) {
    errors.price = 'El precio es obligatorio';
  } else if (isNaN(Number(data.price)) || Number(data.price) < 0) {
    errors.price = 'El precio debe ser un número mayor o igual a 0';
  }

  if (data.stock === '' || data.stock === undefined) {
    errors.stock = 'El stock es obligatorio';
  } else if (
    isNaN(Number(data.stock)) ||
    Number(data.stock) < 0 ||
    !Number.isInteger(Number(data.stock))
  ) {
    errors.stock = 'El stock debe ser un número entero mayor o igual a 0';
  }

  if (!data.categoryId) {
    errors.categoryId = 'La categoría es obligatoria';
  }

  if (data.imageUrl && !/^https?:\/\/.+/.test(data.imageUrl)) {
    errors.imageUrl = 'La URL de imagen debe comenzar con http:// o https://';
  }

  return errors;
}

export function ProductForm({ product, categories, mode }: ProductFormProps) {
  const router = useRouter();

  const [formData, setFormData] = useState<ProductFormData>({
    name: product?.name ?? '',
    description: product?.description ?? '',
    price: product?.price ?? '',
    stock: product?.stock ?? '',
    categoryId: product?.categoryId ?? '',
    sku: product?.sku ?? '',
    imageUrl: product?.imageUrl ?? '',
    isActive: product?.isActive ?? true,
  });

  const [errors, setErrors] = useState<ProductFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const handleChange = useCallback(
    (field: keyof ProductFormData, value: string | boolean) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      // Clear error on change
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    },
    [errors]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      // Scroll to first error
      const firstErrorEl = document.querySelector('.input-error');
      firstErrorEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
        sku: String(formData.sku).trim().toUpperCase(),
      };

      const url =
        mode === 'create' ? '/api/products' : `/api/products/${product!.id}`;
      const method = mode === 'create' ? 'POST' : 'PUT';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setServerError(result.error ?? 'Error desconocido');
        return;
      }

      router.push('/products');
      router.refresh();
    } catch {
      setServerError('Error de conexión. Inténtalo de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const categoryOptions = categories.map((c) => ({
    value: c.id,
    label: c.name,
  }));

  return (
    <form onSubmit={handleSubmit} noValidate className="product-form">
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

      <div className="form-grid">
        <div className="form-grid-full">
          <Input
            label="Nombre del producto"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            error={errors.name}
            placeholder="Ej: Laptop Pro 15&quot;"
            required
            maxLength={120}
          />
        </div>

        <Input
          label="SKU"
          value={formData.sku}
          onChange={(e) => handleChange('sku', e.target.value.toUpperCase())}
          error={errors.sku}
          placeholder="Ej: EL-LAP-001"
          required
          hint="Identificador único del producto (se guardará en mayúsculas)"
        />

        <Select
          label="Categoría"
          value={formData.categoryId}
          onChange={(e) => handleChange('categoryId', e.target.value)}
          error={errors.categoryId}
          options={categoryOptions}
          placeholder="Selecciona una categoría"
          required
        />

        <Input
          label="Precio (€)"
          type="number"
          value={formData.price}
          onChange={(e) => handleChange('price', e.target.value)}
          error={errors.price}
          placeholder="0.00"
          min="0"
          step="0.01"
          required
        />

        {mode === 'create' && (
          <Input
            label="Stock inicial"
            type="number"
            value={formData.stock}
            onChange={(e) => handleChange('stock', e.target.value)}
            error={errors.stock}
            placeholder="0"
            min="0"
            step="1"
            required
            hint="Después de crear el producto, gestiona el stock desde el panel de movimientos"
          />
        )}

        <div className="form-grid-full">
          <Textarea
            label="Descripción"
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            error={errors.description}
            placeholder="Describe el producto..."
            rows={4}
            maxLength={1000}
          />
        </div>

        <div className="form-grid-full">
          <Input
            label="URL de imagen"
            type="url"
            value={formData.imageUrl ?? ''}
            onChange={(e) => handleChange('imageUrl', e.target.value)}
            error={errors.imageUrl}
            placeholder="https://ejemplo.com/imagen.jpg"
            hint="Opcional: URL de la imagen del producto"
          />
        </div>

        <div className="form-grid-full">
          <div className="form-toggle-row">
            <div>
              <p className="input-label">Estado del producto</p>
              <p className="input-hint">
                Los productos inactivos no se muestran en el catálogo
              </p>
            </div>
            <Toggle
              id="isActive"
              checked={formData.isActive}
              onChange={(val) => handleChange('isActive', val)}
              label={formData.isActive ? 'Activo' : 'Inactivo'}
            />
          </div>
        </div>
      </div>

      <div className="form-actions">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={isSubmitting}
        >
          Cancelar
        </Button>
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <span className="btn-spinner" />
              {mode === 'create' ? 'Creando...' : 'Guardando...'}
            </>
          ) : mode === 'create' ? (
            'Crear producto'
          ) : (
            'Guardar cambios'
          )}
        </Button>
      </div>
    </form>
  );
}
