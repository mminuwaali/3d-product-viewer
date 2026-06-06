'use client';

// Framework
import React from 'react';

// External
import { Check } from 'lucide-react';

// Internal
import { cn } from '@/lib/utils';
import { PRODUCT_COLORS } from '@/constants/data';
import { useProductStore } from '@/store/useProductStore';

export function ColorSelector() {
  const selectedColor = useProductStore((state) => state.selectedColor);
  const setColor = useProductStore((state) => state.setColor);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end">
        <label className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400">
          Color: <span className="text-black ml-1">{selectedColor.name}</span>
        </label>
      </div>
      
      <div className="flex flex-wrap gap-3">
        {PRODUCT_COLORS.map((color) => (
          <button
            key={color.name}
            onClick={() => setColor(color)}
            className={cn(
              "w-10 h-10 rounded-full border-2 transition-all duration-300 flex items-center justify-center relative group",
              selectedColor.name === color.name 
                ? "border-black scale-110" 
                : "border-transparent hover:border-gray-200"
            )}
          >
            <span 
              className="w-7 h-7 rounded-full shadow-inner" 
              style={{ backgroundColor: color.value }}
            />
            {selectedColor.name === color.name && (
              <Check size={14} className={cn(
                "absolute inset-0 m-auto pointer-events-none",
                color.value === '#ffffff' ? "text-black" : "text-white"
              )} />
            )}
            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-black text-white text-[9px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
              {color.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
