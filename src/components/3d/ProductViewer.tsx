'use client';

// Framework
import React from 'react';

// External
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { 
  OrbitControls, 
  Stage, 
  Environment, 
  ContactShadows, 
  useProgress, 
  Html 
} from '@react-three/drei';

// Internal
import { Shirt } from './Shirt';
import { useProductStore } from '@/store/useProductStore';

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center w-full">
        <div className="w-48 h-1 bg-gray-200 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-black"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-2 text-xs font-medium text-gray-500 uppercase tracking-widest">
          Loading {Math.round(progress)}%
        </p>
      </div>
    </Html>
  );
}

export function ProductViewer() {
  const autoRotate = useProductStore((state) => state.autoRotate);
  const showShadows = useProductStore((state) => state.showShadows);
  const controlsRef = React.useRef<OrbitControlsImpl>(null);

  const handleReset = React.useCallback(() => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  }, []);

  return (
    <div className="relative w-full h-full bg-[#f8f8f8]">
      <Canvas
        shadows={{ type: THREE.PCFShadowMap }}
        camera={{ position: [0, 0, 4], fov: 45 }}
        gl={{ 
          preserveDrawingBuffer: true, 
          antialias: true,
          shadowMapType: THREE.PCFShadowMap 
        }}
        onDoubleClick={handleReset}
      >
        <React.Suspense fallback={<Loader />}>
          <Stage
            intensity={0.5}
            environment="city"
            adjustCamera={1.2}
            shadows={showShadows ? 'contact' : false}
          >
            <Shirt />
          </Stage>
          
          <OrbitControls
            ref={controlsRef}
            autoRotate={autoRotate}
            autoRotateSpeed={4}
            enableDamping
            dampingFactor={0.05}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 1.5}
            makeDefault
          />
          
          <Environment preset="city" />
          
          {showShadows && (
            <ContactShadows
              position={[0, -0.8, 0]}
              opacity={0.4}
              scale={10}
              blur={2.5}
              far={0.8}
            />
          )}
        </React.Suspense>
      </Canvas>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none opacity-40">
        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">
          Drag to Rotate • Scroll to Zoom
        </p>
      </div>
    </div>
  );
}
