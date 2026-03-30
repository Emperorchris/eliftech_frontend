'use client';

import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/api';
import { PaginatedProducts, SortOption } from '@/lib/types';

interface UseProductsOptions {
  shopId: string | null;
  category?: string;
  sortBy?: SortOption;
  page?: number;
  limit?: number;
}

export function useProducts({ shopId, category, sortBy, page = 1, limit = 12 }: UseProductsOptions) {
  const [data, setData] = useState<PaginatedProducts | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    if (!shopId) {
      setData(null);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const params: Record<string, string | number> = { page, limit };
      if (category) params.category = category;
      if (sortBy) params.sortBy = sortBy;

      const response = await api.get<PaginatedProducts>(
        `/shops/${shopId}/products`,
        { params }
      );
      setData(response.data);
    } catch {
      setError('Failed to load products. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [shopId, category, sortBy, page, limit]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { data, loading, error, refetch: fetchProducts };
}
