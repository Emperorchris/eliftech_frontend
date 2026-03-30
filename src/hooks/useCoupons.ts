'use client';

import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/api';
import { Coupon } from '@/lib/types';

export function useCoupons() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCoupons = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get<Coupon[]>('/coupons');
      setCoupons(response.data);
    } catch {
      setError('Failed to load coupons. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCoupons();
  }, [fetchCoupons]);

  return { coupons, loading, error, refetch: fetchCoupons };
}
