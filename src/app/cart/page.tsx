'use client';

import CartItemList from '@/components/cart/CartItemList';
import CartSummary from '@/components/cart/CartSummary';
import OrderForm from '@/components/cart/OrderForm';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const { items } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left: Order Form */}
        <div className="lg:w-[400px] lg:flex-shrink-0 order-2 lg:order-1">
          {items.length > 0 && <OrderForm />}
        </div>

        {/* Right: Cart Items + Summary */}
        <div className="flex-1 min-w-0 space-y-6 order-1 lg:order-2">
          <CartItemList />
          {items.length > 0 && <CartSummary />}
        </div>
      </div>
    </div>
  );
}
