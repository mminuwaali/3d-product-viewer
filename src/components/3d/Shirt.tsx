'use client';

// Framework
import React from 'react';

// External
import * as THREE from 'three';
import { useGLTF } from '@react-three/drei';
import { GLTF } from 'three-stdlib';

// Internal
import { useProductStore } from '@/store/useProductStore';

interface ShirtGLTF extends GLTF {
  nodes: {
    T_Shirt_male: THREE.Mesh;
  };
  materials: {
    lambert1: THREE.MeshStandardMaterial;
  };
}

export function Shirt() {
  const { nodes, materials } = useGLTF('/models/shirt.glb') as unknown as ShirtGLTF;
  const selectedColor = useProductStore((state) => state.selectedColor);
  const showWireframe = useProductStore((state) => state.showWireframe);

  // Performance: Memoize material to avoid re-creating on every render
  const material = React.useMemo(() => {
    const mat = materials.lambert1.clone();
    mat.color = new THREE.Color(selectedColor.value);
    mat.wireframe = showWireframe;
    return mat;
  }, [materials.lambert1, selectedColor.value, showWireframe]);

  return (
    <group dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.T_Shirt_male.geometry}
        material={material}
      />
    </group>
  );
}

// Pre-load the model to avoid pop-in
useGLTF.preload('/models/shirt.glb');
