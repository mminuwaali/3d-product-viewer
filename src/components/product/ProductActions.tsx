'use client';

// Framework
import React from 'react';

// External
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ArrowRight, Check } from 'lucide-react';

// Internal
import { cn } from '@/lib/utils';

export function ProductActions() {
  const [isAdding, setIsAdding] = React.useState(false);

  const handleAddToCart = React.useCallback(() => {
    setIsAdding(true);
    setTimeout(() => setIsAdding(false), 2000);
  }, []);

  return (
    <div className="flex flex-col gap-3 pt-6">
      <button
        onClick={handleAddToCart}
        disabled={isAdding}
        className={cn(
          "w-full h-16 flex items-center justify-center gap-3 font-black uppercase tracking-widest transition-all duration-300 relative overflow-hidden",
          isAdding ? "bg-green-600 text-white" : "bg-black text-white hover:bg-gray-800"
        )}
      >
        <AnimatePresence mode="wait">
          {isAdding ? (
            <motion.div
              key="added"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="flex items-center gap-2"
            >
              <Check size={20} />
              <span>Added to Bag</span>
            </motion.div>
          ) : (
            <motion.div
              key="add"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="flex items-center gap-2"
            >
              <ShoppingBag size={20} />
              <span>Add to Bag</span>
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      <button className="w-full h-16 bg-white border-2 border-black text-black flex items-center justify-center gap-3 font-black uppercase tracking-widest hover:bg-gray-50 transition-all duration-200">
        <span>Buy it Now</span>
        <ArrowRight size={20} />
      </button>
      
      <p className="text-[10px] text-gray-400 text-center uppercase tracking-widest font-medium py-2">
        Free express shipping on all orders over $150
      </p>
    </div>
  );
}
