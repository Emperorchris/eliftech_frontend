'use client';

import { useCoupons } from '@/hooks/useCoupons';
import CouponCard from '@/components/coupons/CouponCard';
import Spinner from '@/components/ui/Spinner';
import EmptyState from '@/components/ui/EmptyState';
import Button from '@/components/ui/Button';
import { Ticket } from 'lucide-react';

export default function CouponsPage() {
  const { coupons, loading, error, refetch } = useCoupons();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Available Coupons</h1>

      {loading && <Spinner className="py-12" />}

      {error && (
        <EmptyState
          title="Error loading coupons"
          description={error}
          action={
            <Button variant="outline" onClick={refetch}>
              Try Again
            </Button>
          }
        />
      )}

      {!loading && !error && coupons.length === 0 && (
        <EmptyState
          icon={<Ticket className="w-8 h-8 text-gray-400" />}
          title="No coupons available"
          description="Check back later for discounts and deals."
        />
      )}

      {!loading && !error && coupons.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {coupons.map((coupon) => (
            <CouponCard key={coupon.id} coupon={coupon} />
          ))}
        </div>
      )}
    </div>
  );
}
