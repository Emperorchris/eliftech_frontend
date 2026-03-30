'use client';

import { useCart } from '@/context/CartContext';
import CartItem from './CartItem';
import EmptyState from '@/components/ui/EmptyState';
import { ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';

export default function CartItemList() {
  const { items, updateQuantity, removeFromCart } = useCart();

  const handleRemove = (productId: string) => {
    removeFromCart(productId);
    toast.success('Item removed from cart');
  };

  if (items.length === 0) {
    return (
      <EmptyState
        icon={<ShoppingCart className="w-8 h-8 text-gray-400" />}
        title="Your cart is empty"
        description="Browse shops and add products to get started."
        action={
          <Link href="/shop">
            <Button>Browse Shops</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div>
      <h2 className="text-lg font-bold text-gray-900 mb-4">
        Cart Items ({items.length})
      </h2>
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        {items.map((item) => (
          <CartItem
            key={item.product.id}
            item={item}
            onUpdateQuantity={updateQuantity}
            onRemove={handleRemove}
          />
        ))}
      </div>
    </div>
  );
}
