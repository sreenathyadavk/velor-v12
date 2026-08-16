import React, { useMemo, useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CarConfigState } from '../../types/car';
import { ExteriorVehicle } from './ExteriorVehicle';
import { MechanicalAssembly } from './MechanicalAssembly';

interface CarModelProps {
  config: CarConfigState;
  modelRotationY?: number;
  modelPositionX?: number;
  modelPositionY?: number;
  modelPositionZ?: number;
  userRotationY?: number;
  idleFloat?: boolean;
  explodedProgress?: number;
}

export const CarModel: React.FC<CarModelProps> = ({
  config,
  modelRotationY = 0,
  modelPositionX = 0,
  modelPositionY = 0,
  modelPositionZ = 0,
  userRotationY = 0,
  idleFloat = true,
  explodedProgress = 0,
}) => {
  const vehicleRoot = useRef<THREE.Group>(null);
  const internalRef = useRef<THREE.Group>(null);

  // Load car.glb once to calculate global scale and ground alignment
  const { scene } = useGLTF('/models/car.glb');

  // Normalize model scale and align base precisely to ground y = 0
  const normalizedData = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    box.getSize(size);
    const center = new THREE.Vector3();
    box.getCenter(center);

    // Supercar length ~4.6 units
    const maxDim = Math.max(size.x, size.y, size.z);
    const targetLength = 4.6;
    const scaleFactor = targetLength / (size.z > size.x ? size.z : maxDim);

    return {
      center,
      size,
      scaleFactor,
      minY: box.min.y,
    };
  }, [scene]);

  // Smooth frame updates for rotation, position, and subtle idle drift
  useFrame((state, delta) => {
    if (vehicleRoot.current) {
      // Smooth lerp to combined cinematic + user 360 rotation
      const targetRotY = modelRotationY + userRotationY;
      vehicleRoot.current.rotation.y = THREE.MathUtils.lerp(
        vehicleRoot.current.rotation.y,
        targetRotY,
        delta * 6.0
      );

      // Smooth lerp to scroll target position
      vehicleRoot.current.position.x = THREE.MathUtils.lerp(
        vehicleRoot.current.position.x,
        modelPositionX,
        delta * 3.5
      );
      vehicleRoot.current.position.y = THREE.MathUtils.lerp(
        vehicleRoot.current.position.y,
        modelPositionY,
        delta * 3.5
      );
      vehicleRoot.current.position.z = THREE.MathUtils.lerp(
        vehicleRoot.current.position.z,
        modelPositionZ,
        delta * 3.5
      );
    }

    if (internalRef.current && idleFloat) {
      // Subtle organic vehicle breathing (dampened during exploded sequence)
      const damp = Math.max(0, 1 - explodedProgress * 0.85);
      const t = state.clock.getElapsedTime();
      internalRef.current.position.y = Math.sin(t * 1.2) * 0.008 * damp;
    }
  });

  return (
    <group ref={vehicleRoot} position={[0, 0, 0]}>
      <group ref={internalRef}>
        <group
          scale={normalizedData.scaleFactor}
          position={[
            -normalizedData.center.x * normalizedData.scaleFactor,
            -normalizedData.minY * normalizedData.scaleFactor,
            -normalizedData.center.z * normalizedData.scaleFactor,
          ]}
        >
          {/* Primary Exterior & Interior Vehicle Body */}
          <ExteriorVehicle config={config} explodedProgress={explodedProgress} />

          {/* Complementary Internal Mechanical Sub-assemblies */}
          <MechanicalAssembly explodedProgress={explodedProgress} />
        </group>
      </group>
    </group>
  );
};
