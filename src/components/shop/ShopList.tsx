'use client';

import { Shop } from '@/lib/types';
import ShopCard from './ShopCard';
import ShopRatingFilter from './ShopRatingFilter';
import Spinner from '@/components/ui/Spinner';
import Button from '@/components/ui/Button';

interface ShopListProps {
  shops: Shop[];
  loading: boolean;
  error: string | null;
  selectedShop: Shop | null;
  onSelectShop: (shop: Shop) => void;
  ratingMin?: number;
  ratingMax?: number;
  onRatingFilterChange: (min?: number, max?: number) => void;
  onRetry: () => void;
}

export default function ShopList({
  shops,
  loading,
  error,
  selectedShop,
  onSelectShop,
  ratingMin,
  ratingMax,
  onRatingFilterChange,
  onRetry,
}: ShopListProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-gray-900">Shops</h2>

      <ShopRatingFilter
        selectedMin={ratingMin}
        selectedMax={ratingMax}
        onFilterChange={onRatingFilterChange}
      />

      {loading && <Spinner className="py-8" />}

      {error && (
        <div className="text-center py-4">
          <p className="text-sm text-red-600 mb-2">{error}</p>
          <Button size="sm" variant="outline" onClick={onRetry}>
            Try Again
          </Button>
        </div>
      )}

      {!loading && !error && shops.length === 0 && (
        <p className="text-sm text-gray-500 py-4 text-center">
          No shops found for this rating range.
        </p>
      )}

      {!loading && !error && (
        <div className="space-y-1">
          {shops.map((shop) => (
            <ShopCard
              key={shop.id}
              shop={shop}
              isSelected={selectedShop?.id === shop.id}
              onSelect={onSelectShop}
            />
          ))}
        </div>
      )}
    </div>
  );
}
