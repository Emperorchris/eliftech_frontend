'use client';

import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/api';
import { Shop } from '@/lib/types';

interface UseShopsOptions {
  minRating?: number;
  maxRating?: number;
}

export function useShops(options?: UseShopsOptions) {
  const [shops, setShops] = useState<Shop[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchShops = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const params: Record<string, number> = {};
      if (options?.minRating !== undefined) params.minRating = options.minRating;
      if (options?.maxRating !== undefined) params.maxRating = options.maxRating;
      const response = await api.get<Shop[]>('/shops', { params });
      setShops(response.data);
    } catch {
      setError('Failed to load shops. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [options?.minRating, options?.maxRating]);

  useEffect(() => {
    fetchShops();
  }, [fetchShops]);

  return { shops, loading, error, refetch: fetchShops };
}
