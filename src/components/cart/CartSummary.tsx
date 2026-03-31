'use client';

import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import CouponInput from './CouponInput';

export default function CartSummary() {
  const { items, itemsByShop, totalPrice, discountedPrice, coupon } = useCart();

  if (items.length === 0) return null;

  const discountAmount = totalPrice - discountedPrice;
  const shopCount = itemsByShop.size;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
      <h3 className="text-lg font-bold text-gray-900">Order Summary</h3>

      {shopCount > 1 && (
        <p className="text-sm text-indigo-600">
          Items from {shopCount} shops — {shopCount} separate orders will be created.
        </p>
      )}

      <CouponInput />

      <div className="border-t border-gray-100 pt-4 space-y-2">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Subtotal</span>
          <span>{formatPrice(totalPrice)}</span>
        </div>
        {coupon && (
          <div className="flex justify-between text-sm text-green-600">
            <span>-{coupon.discountPercent}% Discount</span>
            <span>-{formatPrice(discountAmount)}</span>
          </div>
        )}
        <div className="flex justify-between text-lg font-bold text-gray-900 pt-2 border-t border-gray-100">
          <span>Total</span>
          <span>{formatPrice(discountedPrice)}</span>
        </div>
      </div>
    </div>
  );
}
