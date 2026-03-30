'use client';

import { Order } from '@/lib/types';
import OrderCard from './OrderCard';
import EmptyState from '@/components/ui/EmptyState';
import Spinner from '@/components/ui/Spinner';
import { Search, FileText } from 'lucide-react';

interface OrderListProps {
  orders: Order[];
  loading: boolean;
  error: string | null;
  hasSearched: boolean;
}

export default function OrderList({ orders, loading, error, hasSearched }: OrderListProps) {
  if (loading) {
    return <Spinner className="py-12" />;
  }

  if (error) {
    return (
      <EmptyState
        title="Error loading orders"
        description={error}
      />
    );
  }

  if (!hasSearched) {
    return (
      <EmptyState
        icon={<Search className="w-8 h-8 text-gray-400" />}
        title="Search for your orders"
        description="Enter your email and phone number, or order ID to find your past orders."
      />
    );
  }

  if (orders.length === 0) {
    return (
      <EmptyState
        icon={<FileText className="w-8 h-8 text-gray-400" />}
        title="No orders found"
        description="We couldn&apos;t find any orders matching your search. Please check your details and try again."
      />
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-gray-900">
        Found {orders.length} order{orders.length !== 1 ? 's' : ''}
      </h3>
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </div>
  );
}
