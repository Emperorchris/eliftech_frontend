'use client';

interface RatingRange {
  label: string;
  min?: number;
  max?: number;
}

const ratingRanges: RatingRange[] = [
  { label: 'All' },
  { label: '4.0 - 5.0', min: 4, max: 5 },
  { label: '3.0 - 4.0', min: 3, max: 4 },
  { label: '2.0 - 3.0', min: 2, max: 3 },
];

interface ShopRatingFilterProps {
  selectedMin?: number;
  selectedMax?: number;
  onFilterChange: (min?: number, max?: number) => void;
}

export default function ShopRatingFilter({
  selectedMin,
  selectedMax,
  onFilterChange,
}: ShopRatingFilterProps) {
  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
        Filter by Rating
      </h3>
      <div className="flex flex-wrap gap-2">
        {ratingRanges.map((range) => {
          const isActive =
            range.min === selectedMin && range.max === selectedMax;
          return (
            <button
              key={range.label}
              onClick={() => onFilterChange(range.min, range.max)}
              className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors duration-200 ${
                isActive
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {range.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
