'use client';

import { Shop } from '@/lib/types';
import StarRating from '@/components/ui/StarRating';
import { Store } from 'lucide-react';

interface ShopCardProps {
  shop: Shop;
  isSelected: boolean;
  onSelect: (shop: Shop) => void;
}

export default function ShopCard({ shop, isSelected, onSelect }: ShopCardProps) {
  return (
    <button
      onClick={() => onSelect(shop)}
      className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all duration-200 ${
        isSelected
          ? 'bg-indigo-50 border-2 border-indigo-500 shadow-sm'
          : 'bg-white border-2 border-transparent hover:bg-gray-50 hover:border-gray-200'
      }`}
    >
      <div
        className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
          isSelected ? 'bg-indigo-100' : 'bg-gray-100'
        }`}
      >
        <Store className={`w-5 h-5 ${isSelected ? 'text-indigo-600' : 'text-gray-400'}`} />
      </div>
      <div className="min-w-0 flex-1">
        <p className={`text-sm font-medium truncate ${isSelected ? 'text-indigo-900' : 'text-gray-900'}`}>
          {shop.name}
        </p>
        <StarRating rating={shop.rating} size="sm" />
      </div>
    </button>
  );
}
