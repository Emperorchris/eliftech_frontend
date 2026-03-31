'use client';

import { useCart } from '@/context/CartContext';
import CartItem from './CartItem';
import EmptyState from '@/components/ui/EmptyState';
import { ShoppingCart, Store } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';
import { formatPrice } from '@/lib/utils';

export default function CartItemList() {
  const { items, itemsByShop, updateQuantity, removeFromCart } = useCart();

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

  const shopEntries = Array.from(itemsByShop.entries());

  return (
    <div>
      <h2 className="text-lg font-bold text-gray-900 mb-4">
        Cart Items ({items.length})
      </h2>
      <div className="space-y-4">
        {shopEntries.map(([shopId, shopItems]) => {
          const shopName = shopItems[0]?.shopName || 'Unknown Shop';
          const shopSubtotal = shopItems.reduce(
            (sum, item) => sum + item.product.price * item.quantity,
            0
          );

          return (
            <div key={shopId} className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-100">
                <Store className="w-4 h-4 text-indigo-600" />
                <h3 className="text-sm font-semibold text-gray-900">{shopName}</h3>
                <span className="ml-auto text-sm text-gray-500">
                  Subtotal: {formatPrice(shopSubtotal)}
                </span>
              </div>
              {shopItems.map((item) => (
                <CartItem
                  key={item.product.id}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemove={handleRemove}
                />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
