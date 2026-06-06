'use client';

// Framework
import React from 'react';
import dynamic from 'next/dynamic';

// Internal
import { ViewerControls } from '@/components/3d/ViewerControls';
import { SizeSelector } from '@/components/product/SizeSelector';
import { ColorSelector } from '@/components/product/ColorSelector';
import { ProductHeader } from '@/components/product/ProductHeader';
import { ProductActions } from '@/components/product/ProductActions';
import { QuantitySelector } from '@/components/product/QuantitySelector';

// Dynamically import the 3D Viewer with SSR disabled to avoid hydration issues
const ProductViewer = dynamic(
  () => import('@/components/3d/ProductViewer').then((mod) => mod.ProductViewer),
  { 
    ssr: false,
    loading: () => (
      <div className="w-full h-full bg-[#f8f8f8] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-gray-200 border-t-black rounded-full animate-spin" />
          <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Initializing Engine</p>
        </div>
      </div>
    )
  }
);

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <div className="flex flex-col lg:flex-row h-screen overflow-hidden">
        
        {/* Left Side: 3D Viewer Section */}
        <section className="relative w-full h-[50vh] lg:h-full lg:w-[55%] xl:w-[60%] order-2 lg:order-1 border-b lg:border-b-0 lg:border-r border-gray-100">
          <ProductViewer />
          
          {/* Overlay Controls */}
          <div className="absolute bottom-8 right-8 z-10">
            <ViewerControls />
          </div>
          
          {/* Branding / Navigation Overlay */}
          <div className="absolute top-8 left-8 z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-black flex items-center justify-center">
                <span className="text-white font-black text-xl italic tracking-tighter">3D</span>
              </div>
              <div className="flex flex-col">
                <span className="text-black font-black text-xs uppercase tracking-widest leading-none">Studio</span>
                <span className="text-gray-400 font-bold text-[9px] uppercase tracking-widest">Premium Goods</span>
              </div>
            </div>
          </div>
        </section>

        {/* Right Side: Product Details Section */}
        <section className="w-full h-[50vh] lg:h-full lg:w-[45%] xl:w-[40%] order-1 lg:order-2 overflow-y-auto scrollbar-hide">
          <div className="max-w-xl mx-auto px-6 py-12 lg:px-12 lg:py-24 space-y-10">
            
            <ProductHeader />
            
            <div className="space-y-8 pt-6 border-t border-gray-100">
              <ColorSelector />
              <SizeSelector />
              <QuantitySelector />
            </div>
            
            <ProductActions />
            
            {/* Additional Info Footer */}
            <div className="pt-12 grid grid-cols-2 gap-8 border-t border-gray-100">
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-black mb-2">Composition</h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                  100% Sustainable Cotton<br />
                  3D-Knitted Seamless Tech
                </p>
              </div>
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-black mb-2">Care Guide</h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Cold machine wash<br />
                  Do not tumble dry
                </p>
              </div>
            </div>
          </div>
        </section>
        
      </div>
    </main>
  );
}
