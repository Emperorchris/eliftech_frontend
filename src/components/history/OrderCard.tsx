'use client';

import { Order } from '@/lib/types';
import { formatPrice, formatDate, truncateId } from '@/lib/utils';
import { useCart } from '@/context/CartContext';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { RotateCcw, Tag } from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { useState } from 'react';

interface OrderCardProps {
  order: Order;
}

export default function OrderCard({ order }: OrderCardProps) {
  const { addToCart, items, shopId, forceAddToCart } = useCart();
  const [reordered, setReordered] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleReorder = () => {
    if (items.length > 0 && shopId && shopId !== order.shopId) {
      setShowConfirm(true);
      return;
    }
    doReorder(false);
  };

  const doReorder = (force: boolean) => {
    order.items.forEach((item, index) => {
      const product = {
        id: item.productId,
        name: item.productName,
        price: item.price,
        category: '',
        shopId: order.shopId,
      };
      if (force && index === 0) {
        forceAddToCart(product);
      } else {
        for (let q = 0; q < item.quantity; q++) {
          addToCart(product);
        }
      }
    });
    setReordered(true);
    setShowConfirm(false);
    toast.success('Items added to cart!');
  };

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
          <div>
            <p className="text-xs text-gray-500 mb-1">Order ID</p>
            <p className="text-sm font-mono font-medium text-gray-900">
              {truncateId(order.id, 12)}
            </p>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-xs text-gray-500 mb-1">Date</p>
            <p className="text-sm text-gray-900">{formatDate(order.createdAt)}</p>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-4 mb-4">
          <div className="space-y-2">
            {order.items.map((item) => (
              <div
                key={item.productId}
                className="flex justify-between text-sm"
              >
                <span className="text-gray-600">
                  {item.productName} x{item.quantity}
                </span>
                <span className="text-gray-900 font-medium">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {order.couponCode && (
          <div className="flex items-center gap-2 mb-3">
            <Tag className="w-3 h-3 text-green-600" />
            <Badge variant="success">
              {order.couponCode} (-{order.discount}%)
            </Badge>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <div>
            <p className="text-sm text-gray-500">Total</p>
            <p className="text-lg font-bold text-gray-900">
              {formatPrice(order.totalPrice)}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {reordered ? (
              <Link href="/cart">
                <Button size="sm" variant="primary">
                  Go to Cart
                </Button>
              </Link>
            ) : (
              <Button size="sm" variant="outline" onClick={handleReorder}>
                <RotateCcw className="w-4 h-4 mr-1" />
                Reorder
              </Button>
            )}
          </div>
        </div>
      </div>

      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full shadow-xl">
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Replace cart items?
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Your cart contains items from another shop. Do you want to clear the
              cart and reorder?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 px-4 py-2 text-sm font-medium border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => doReorder(true)}
                className="flex-1 px-4 py-2 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Clear & Reorder
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
