'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import api from '@/lib/api';
import Button from '@/components/ui/Button';
import { Tag, X } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CouponInput() {
  const { coupon, applyCoupon, removeCoupon } = useCart();
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  const handleApply = async () => {
    if (!code.trim()) return;

    try {
      setLoading(true);
      const response = await api.post<{ discountPercent: number }>(
        '/coupons/validate',
        { code: code.trim() }
      );

      applyCoupon(code.trim(), response.data.discountPercent);
      toast.success(`Coupon applied! ${response.data.discountPercent}% discount`);
      setCode('');
    } catch {
      toast.error('Invalid or expired coupon code');
    } finally {
      setLoading(false);
    }
  };

  if (coupon) {
    return (
      <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg px-4 py-3">
        <div className="flex items-center gap-2">
          <Tag className="w-4 h-4 text-green-600" />
          <span className="text-sm font-medium text-green-800">
            {coupon.code} — {coupon.discountPercent}% off
          </span>
        </div>
        <button
          onClick={() => {
            removeCoupon();
            toast.success('Coupon removed');
          }}
          className="p-1 text-green-600 hover:text-green-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Enter coupon code"
        className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        onKeyDown={(e) => e.key === 'Enter' && handleApply()}
      />
      <Button size="sm" onClick={handleApply} loading={loading} disabled={!code.trim()}>
        Apply
      </Button>
    </div>
  );
}
