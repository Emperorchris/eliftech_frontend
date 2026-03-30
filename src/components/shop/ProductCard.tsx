'use client';

import { Product } from '@/lib/types';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import Badge from '@/components/ui/Badge';
import { UtensilsCrossed, Plus, Minus, ShoppingCart } from 'lucide-react';
import toast from 'react-hot-toast';
import Image from 'next/image';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  shopName: string;
}

export default function ProductCard({ product, shopName }: ProductCardProps) {
  const { items, addToCart, updateQuantity, needsShopConfirmation, forceAddToCart } = useCart();
  const [showConfirm, setShowConfirm] = useState(false);

  const cartItem = items.find((item) => item.product.id === product.id);
  const quantity = cartItem?.quantity || 0;

  const handleAdd = () => {
    if (needsShopConfirmation(product)) {
      setShowConfirm(true);
      return;
    }
    const success = addToCart(product, shopName);
    if (success) {
      toast.success(`${product.name} added to cart`);
    }
  };

  const handleForceAdd = () => {
    forceAddToCart(product, shopName);
    setShowConfirm(false);
    toast.success(`Cart cleared. ${product.name} added to cart`);
  };

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col">
        <div className="relative aspect-[4/3] bg-gray-100 flex items-center justify-center">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          ) : (
            <UtensilsCrossed className="w-12 h-12 text-gray-300" />
          )}
        </div>
        <div className="p-4 flex flex-col flex-1">
          <Badge className="self-start mb-2">{product.category}</Badge>
          <h3 className="text-sm font-medium text-gray-900 mb-1 line-clamp-2">
            {product.name}
          </h3>
          <p className="text-lg font-bold text-gray-900 mt-auto mb-3">
            {formatPrice(product.price)}
          </p>
          {quantity > 0 ? (
            <div className="flex items-center justify-between bg-indigo-50 rounded-lg px-3 py-2">
              <button
                onClick={() => updateQuantity(product.id, quantity - 1)}
                className="w-8 h-8 rounded-full bg-white text-indigo-600 flex items-center justify-center hover:bg-indigo-100 transition-colors shadow-sm"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-bold text-indigo-700">{quantity}</span>
              <button
                onClick={() => {
                  updateQuantity(product.id, quantity + 1);
                  toast.success(`${product.name} quantity updated`);
                }}
                className="w-8 h-8 rounded-full bg-white text-indigo-600 flex items-center justify-center hover:bg-indigo-100 transition-colors shadow-sm"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAdd}
              className="flex items-center justify-center gap-2 w-full bg-indigo-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors duration-200"
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </button>
          )}
        </div>
      </div>

      {/* Shop change confirmation modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full shadow-xl">
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Replace cart items?
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Your cart contains items from another shop. Do you want to clear the
              cart and add items from <strong>{shopName}</strong>?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 px-4 py-2 text-sm font-medium border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleForceAdd}
                className="flex-1 px-4 py-2 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Clear & Add
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
