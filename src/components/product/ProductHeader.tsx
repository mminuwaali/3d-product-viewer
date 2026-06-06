'use client';

// Framework
import React from 'react';

export function ProductHeader() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="px-2 py-1 bg-gray-100 text-[10px] font-bold uppercase tracking-wider text-gray-500 rounded">
          New Arrival
        </span>
        <span className="text-gray-400 text-xs font-medium tracking-tight">
          SKU: PROD-3D-SHIRT-001
        </span>
      </div>
      
      <h1 className="text-4xl md:text-5xl font-black tracking-tight text-black leading-tight">
        PERFORMANCE <br />
        ESSENTIAL TEE
      </h1>
      
      <p className="text-2xl font-bold text-black tracking-tight">
        $79.00
      </p>
      
      <p className="text-gray-500 leading-relaxed text-sm md:text-base max-w-md">
        Experience ultimate comfort and modern style with our 3D-crafted Performance Tee. 
        Featuring a tailored fit and premium breathable fabric designed for daily versatility.
      </p>
    </div>
  );
}
