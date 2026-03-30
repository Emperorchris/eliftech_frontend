'use client';

import { useState, useCallback } from 'react';
import { Shop, SortOption } from '@/lib/types';
import { useShops } from '@/hooks/useShops';
import { useProducts } from '@/hooks/useProducts';
import { useCategories } from '@/hooks/useCategories';
import ShopList from '@/components/shop/ShopList';
import ProductGrid from '@/components/shop/ProductGrid';
import CategoryFilter from '@/components/shop/CategoryFilter';
import SortDropdown from '@/components/shop/SortDropdown';
import Pagination from '@/components/shop/Pagination';
import EmptyState from '@/components/ui/EmptyState';
import { Store, ChevronDown, ChevronUp } from 'lucide-react';

export default function ShopPage() {
  const [ratingMin, setRatingMin] = useState<number | undefined>();
  const [ratingMax, setRatingMax] = useState<number | undefined>();
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption | ''>('');
  const [page, setPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { shops, loading: shopsLoading, error: shopsError, refetch: refetchShops } = useShops({
    minRating: ratingMin,
    maxRating: ratingMax,
  });

  const categoryParam = selectedCategories.length > 0 ? selectedCategories.join(',') : undefined;

  const {
    data: productsData,
    loading: productsLoading,
    error: productsError,
    refetch: refetchProducts,
  } = useProducts({
    shopId: selectedShop?.id || null,
    category: categoryParam,
    sortBy: sortBy || undefined,
    page,
    limit: 12,
  });

  const { categories } = useCategories(selectedShop?.id || null);

  const handleRatingFilterChange = useCallback((min?: number, max?: number) => {
    setRatingMin(min);
    setRatingMax(max);
  }, []);

  const handleSelectShop = useCallback((shop: Shop) => {
    setSelectedShop(shop);
    setSelectedCategories([]);
    setSortBy('');
    setPage(1);
    setSidebarOpen(false);
  }, []);

  const handleCategoryToggle = useCallback((category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
    setPage(1);
  }, []);

  const handleClearCategories = useCallback(() => {
    setSelectedCategories([]);
    setPage(1);
  }, []);

  const handleSortChange = useCallback((value: SortOption | '') => {
    setSortBy(value);
    setPage(1);
  }, []);

  const handleClearFilters = useCallback(() => {
    setSelectedCategories([]);
    setSortBy('');
    setPage(1);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Mobile shop toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden flex items-center justify-between bg-white rounded-xl border border-gray-200 p-4"
        >
          <span className="text-sm font-medium text-gray-900">
            {selectedShop ? `Shop: ${selectedShop.name}` : 'Select a Shop'}
          </span>
          {sidebarOpen ? (
            <ChevronUp className="w-5 h-5 text-gray-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-400" />
          )}
        </button>

        {/* Left sidebar */}
        <aside
          className={`lg:w-64 lg:flex-shrink-0 ${
            sidebarOpen ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="lg:sticky lg:top-20 bg-white rounded-xl border border-gray-200 p-4">
            <ShopList
              shops={shops}
              loading={shopsLoading}
              error={shopsError}
              selectedShop={selectedShop}
              onSelectShop={handleSelectShop}
              ratingMin={ratingMin}
              ratingMax={ratingMax}
              onRatingFilterChange={handleRatingFilterChange}
              onRetry={refetchShops}
            />
          </div>
        </aside>

        {/* Right main area */}
        <div className="flex-1 min-w-0">
          {!selectedShop ? (
            <EmptyState
              icon={<Store className="w-8 h-8 text-gray-400" />}
              title="Select a shop to browse products"
              description="Choose a shop from the sidebar to see their menu."
            />
          ) : (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <h1 className="text-2xl font-bold text-gray-900">
                  {selectedShop.name}
                </h1>
                <SortDropdown value={sortBy} onChange={handleSortChange} />
              </div>

              <CategoryFilter
                categories={categories}
                selectedCategories={selectedCategories}
                onCategoryToggle={handleCategoryToggle}
                onClearCategories={handleClearCategories}
              />

              <ProductGrid
                products={productsData?.data || []}
                loading={productsLoading}
                error={productsError}
                shopName={selectedShop.name}
                onRetry={refetchProducts}
                onClearFilters={handleClearFilters}
              />

              {productsData && productsData.totalPages > 1 && (
                <Pagination
                  currentPage={productsData.page}
                  totalPages={productsData.totalPages}
                  total={productsData.total}
                  limit={productsData.limit}
                  onPageChange={setPage}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
