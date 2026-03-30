'use client';

import OrderSearchForm from '@/components/history/OrderSearchForm';
import OrderList from '@/components/history/OrderList';
import { useOrders } from '@/hooks/useOrders';

export default function HistoryPage() {
  const { orders, loading, error, hasSearched, searchByEmail, searchByOrderId } =
    useOrders();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Order History</h1>

      <div className="space-y-6">
        <OrderSearchForm
          onSearchByEmail={(email) => searchByEmail(email)}
          onSearchByOrderId={(orderId) => searchByOrderId(orderId)}
          loading={loading}
        />
        <OrderList
          orders={orders}
          loading={loading}
          error={error}
          hasSearched={hasSearched}
        />
      </div>
    </div>
  );
}
