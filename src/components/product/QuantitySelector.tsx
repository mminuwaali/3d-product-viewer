'use client';

// Framework
import React from 'react';

// External
import { Minus, Plus } from 'lucide-react';

// Internal
import { useProductStore } from '@/store/useProductStore';

export function QuantitySelector() {
  const quantity = useProductStore((state) => state.quantity);
  const setQuantity = useProductStore((state) => state.setQuantity);

  const increment = React.useCallback(() => {
    setQuantity((prev) => prev + 1);
  }, [setQuantity]);

  const decrement = React.useCallback(() => {
    setQuantity((prev) => Math.max(1, prev - 1));
  }, [setQuantity]);

  return (
    <div className="space-y-4">
      <label className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400">
        Quantity
      </label>
      
      <div className="inline-flex items-center border border-gray-200">
        <button
          onClick={decrement}
          className="p-3 hover:bg-gray-100 transition-colors border-r border-gray-200"
          aria-label="Decrease quantity"
        >
          <Minus size={16} />
        </button>
        
        <span className="w-16 text-center text-sm font-black text-black">
          {quantity}
        </span>
        
        <button
          onClick={increment}
          className="p-3 hover:bg-gray-100 transition-colors border-l border-gray-200"
          aria-label="Increase quantity"
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}
