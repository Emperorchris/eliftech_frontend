'use client';

import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/api';

export function useCategories(shopId: string | null) {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = useCallback(async () => {
    if (!shopId) {
      setCategories([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await api.get<string[]>(`/shops/${shopId}/categories`);
      setCategories(response.data);
    } catch {
      setError('Failed to load categories.');
    } finally {
      setLoading(false);
    }
  }, [shopId]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  return { categories, loading, error, refetch: fetchCategories };
}
