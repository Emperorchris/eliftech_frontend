'use client';

import { Coupon } from '@/lib/types';
import { Ticket, Copy, Check } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import toast from 'react-hot-toast';

interface CouponCardProps {
  coupon: Coupon;
}

export default function CouponCard({ coupon }: CouponCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(coupon.code);
      setCopied(true);
      toast.success('Code copied!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy code');
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="relative aspect-[16/9] bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
        {coupon.imageUrl ? (
          <Image
            src={coupon.imageUrl}
            alt={coupon.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="text-center text-white">
            <Ticket className="w-10 h-10 mx-auto mb-2 opacity-80" />
            <p className="text-4xl font-bold">{coupon.discountPercent}%</p>
            <p className="text-sm opacity-80">OFF</p>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-sm font-medium text-gray-900 mb-2">{coupon.name}</h3>
        <div className="flex items-center justify-between">
          <code className="text-sm font-mono bg-gray-100 px-3 py-1.5 rounded-md text-indigo-700 font-bold">
            {coupon.code}
          </code>
          <button
            onClick={handleCopy}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg transition-colors duration-200 ${
              copied
                ? 'bg-green-50 text-green-700'
                : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
