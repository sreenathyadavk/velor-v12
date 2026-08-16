import React, { useMemo, useEffect, useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  classifyMechanicalHierarchy,
  applyExplodedTransform,
  SemanticMeshNode,
} from './CarExplodedManager';

interface MechanicalAssemblyProps {
  explodedProgress: number;
}

export const MechanicalAssembly: React.FC<MechanicalAssemblyProps> = ({
  explodedProgress,
}) => {
  const { scene } = useGLTF('/models/mechanical.glb');
  const clonedScene = useMemo(() => scene.clone(true), [scene]);
  const semanticNodesRef = useRef<SemanticMeshNode[]>([]);
  const currentProgressRef = useRef(0);

  // Classify internal mechanical node tree and enable shadows
  useEffect(() => {
    clonedScene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    semanticNodesRef.current = classifyMechanicalHierarchy(clonedScene);
  }, [clonedScene]);

  // Frame update for smooth interpolation
  useFrame((_, delta) => {
    currentProgressRef.current = THREE.MathUtils.lerp(
      currentProgressRef.current,
      explodedProgress,
      delta * 6.0
    );

    if (semanticNodesRef.current.length > 0) {
      applyExplodedTransform(semanticNodesRef.current, currentProgressRef.current);
    }
  });

  return <primitive object={clonedScene} />;
};

useGLTF.preload('/models/mechanical.glb');
