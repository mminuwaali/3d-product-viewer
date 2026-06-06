// External
import { create } from 'zustand';

// Internal
import { PRODUCT_COLORS } from '@/constants/data';

export const useProductStore = create<ProductState>((set) => ({
  selectedColor: PRODUCT_COLORS[0],
  selectedSize: 'M',
  quantity: 1,

  autoRotate: true,
  showWireframe: false,
  showShadows: true,
  isFullscreen: false,

  setColor: (color) => set({ selectedColor: color }),
  setSize: (size) => set({ selectedSize: size }),
  setQuantity: (quantity) => 
    set((state) => ({ 
      quantity: typeof quantity === 'function' ? quantity(state.quantity) : quantity 
    })),

  toggleAutoRotate: () => set((state) => ({ autoRotate: !state.autoRotate })),
  toggleWireframe: () => set((state) => ({ showWireframe: !state.showWireframe })),
  toggleShadows: () => set((state) => ({ showShadows: !state.showShadows })),
  setFullscreen: (isFullscreen) => set({ isFullscreen }),
  
  resetViewer: () => set({
    autoRotate: true,
    showWireframe: false,
    showShadows: true,
  }),
}));
