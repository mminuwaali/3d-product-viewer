'use client';

// Framework
import React from 'react';

// External
import { 
  RotateCw, 
  Box, 
  Sun, 
  RefreshCcw, 
  Camera, 
  LucideIcon 
} from 'lucide-react';

// Internal
import { cn } from '@/lib/utils';
import { useProductStore } from '@/store/useProductStore';

interface ControlButtonProps {
  active?: boolean;
  onClick: () => void;
  icon: LucideIcon;
  label: string;
}

function ControlButton(props: ControlButtonProps) {
  return (
    <button
      onClick={props.onClick}
      className={cn(
        "p-2.5 rounded-full transition-all duration-200 group relative",
        props.active 
          ? "bg-black text-white shadow-lg" 
          : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
      )}
      title={props.label}
    >
      <props.icon size={18} />
      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        {props.label}
      </span>
    </button>
  );
}

export function ViewerControls() {
  const autoRotate = useProductStore((state) => state.autoRotate);
  const showWireframe = useProductStore((state) => state.showWireframe);
  const showShadows = useProductStore((state) => state.showShadows);
  const toggleAutoRotate = useProductStore((state) => state.toggleAutoRotate);
  const toggleWireframe = useProductStore((state) => state.toggleWireframe);
  const toggleShadows = useProductStore((state) => state.toggleShadows);
  const resetViewer = useProductStore((state) => state.resetViewer);

  const handleScreenshot = React.useCallback(() => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const link = document.createElement('a');
      link.setAttribute('download', 'shirt-customization.png');
      link.setAttribute('href', canvas.toDataURL('image/png').replace('image/png', 'image/octet-stream'));
      link.click();
    }
  }, []);

  return (
    <div className="flex flex-wrap gap-2 items-center justify-center">
      <ControlButton 
        onClick={toggleAutoRotate} 
        active={autoRotate} 
        icon={RotateCw} 
        label="Auto Rotate" 
      />
      <ControlButton 
        onClick={toggleWireframe} 
        active={showWireframe} 
        icon={Box} 
        label="Wireframe" 
      />
      <ControlButton 
        onClick={toggleShadows} 
        active={showShadows} 
        icon={Sun} 
        label="Shadows" 
      />
      <ControlButton 
        onClick={handleScreenshot} 
        icon={Camera} 
        label="Take Screenshot" 
      />
      <div className="w-px h-6 bg-gray-200 mx-1" />
      <ControlButton 
        onClick={resetViewer} 
        icon={RefreshCcw} 
        label="Reset Viewer" 
      />
    </div>
  );
}
