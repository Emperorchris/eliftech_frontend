'use client';

import { useState } from 'react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { Search } from 'lucide-react';

interface OrderSearchFormProps {
  onSearchByEmail: (email: string) => void;
  onSearchByOrderId: (orderId: string) => void;
  loading: boolean;
}

export default function OrderSearchForm({
  onSearchByEmail,
  onSearchByOrderId,
  loading,
}: OrderSearchFormProps) {
  const [mode, setMode] = useState<'email' | 'orderId'>('email');
  const [email, setEmail] = useState('');
  const [orderId, setOrderId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'email') {
      if (email.trim()) {
        onSearchByEmail(email.trim());
      }
    } else {
      if (orderId.trim()) {
        onSearchByOrderId(orderId.trim());
      }
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Find Your Orders</h2>

      {/* Mode tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 mb-6">
        <button
          onClick={() => setMode('email')}
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
            mode === 'email'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Email
        </button>
        <button
          onClick={() => setMode('orderId')}
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
            mode === 'orderId'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Order ID
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'email' ? (
          <Input
            label="Email"
            type="email"
            placeholder="john@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        ) : (
          <Input
            label="Order ID"
            placeholder="Enter your order ID"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
          />
        )}
        <Button
          type="submit"
          className="w-full"
          loading={loading}
          disabled={
            mode === 'email'
              ? !email.trim()
              : !orderId.trim()
          }
        >
          <Search className="w-4 h-4 mr-2" />
          Search Orders
        </Button>
      </form>
    </div>
  );
}
