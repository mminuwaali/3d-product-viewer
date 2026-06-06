'use client';

// Framework
import React from 'react';

// Internal
import { cn } from '@/lib/utils';
import { PRODUCT_SIZES } from '@/constants/data';
import { useProductStore } from '@/store/useProductStore';

export function SizeSelector() {
  const selectedSize = useProductStore((state) => state.selectedSize);
  const setSize = useProductStore((state) => state.setSize);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end">
        <label className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400">
          Select Size
        </label>
        <button className="text-[10px] font-bold uppercase tracking-wider text-black underline underline-offset-4 hover:opacity-60 transition-opacity">
          Size Guide
        </button>
      </div>
      
      <div className="grid grid-cols-4 gap-2">
        {PRODUCT_SIZES.map((size) => (
          <button
            key={size}
            onClick={() => setSize(size)}
            className={cn(
              "py-3 text-sm font-bold border transition-all duration-200",
              selectedSize === size 
                ? "bg-black text-white border-black" 
                : "bg-white text-gray-500 border-gray-200 hover:border-black"
            )}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
