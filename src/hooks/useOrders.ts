'use client';

import { useState, useCallback } from 'react';
import api from '@/lib/api';
import { Order } from '@/lib/types';

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const searchByEmail = useCallback(async (email: string) => {
    try {
      setLoading(true);
      setError(null);
      setHasSearched(true);
      const response = await api.get<Order[]>('/orders/history', {
        params: { email },
      });
      setOrders(response.data);
    } catch {
      setError('Failed to search orders. Please try again.');
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const searchByOrderId = useCallback(async (orderId: string) => {
    try {
      setLoading(true);
      setError(null);
      setHasSearched(true);
      const response = await api.get<Order[]>('/orders/history', {
        params: { orderId },
      });
      setOrders(response.data);
    } catch {
      setError('Failed to search orders. Please try again.');
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, []);

  return { orders, loading, error, hasSearched, searchByEmail, searchByOrderId };
}
