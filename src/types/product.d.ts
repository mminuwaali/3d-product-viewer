interface ProductColor {
  name: string;
  value: string;
}

type ProductSize = 'S' | 'M' | 'L' | 'XL';

interface ProductState {
  selectedColor: ProductColor;
  selectedSize: ProductSize;
  quantity: number;
  
  // Viewer Settings
  autoRotate: boolean;
  showWireframe: boolean;
  showShadows: boolean;
  isFullscreen: boolean;

  // Actions
  setColor: (color: ProductColor) => void;
  setSize: (size: ProductSize) => void;
  setQuantity: (quantity: number | ((prev: number) => number)) => void;
  toggleAutoRotate: () => void;
  toggleWireframe: () => void;
  toggleShadows: () => void;
  setFullscreen: (isFullscreen: boolean) => void;
  resetViewer: () => void;
}
