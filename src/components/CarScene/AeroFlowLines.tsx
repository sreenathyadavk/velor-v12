import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface AeroFlowLinesProps {
  active: boolean;
}

export const AeroFlowLines: React.FC<AeroFlowLinesProps> = ({ active }) => {
  const count = 75;
  const pointsRef = useRef<THREE.Points>(null);

  // Generate aerodynamic flow streamline curves around the vehicle geometry
  const [positions, initialOffsets, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const offsets = new Float32Array(count);
    const spds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Y positions at various aero flow heights (splitter, hood, roof, rear diffuser)
      const streamBand = Math.random();
      let y = 0.2;
      let x = (Math.random() - 0.5) * 1.8;

      if (streamBand < 0.3) {
        // Over hood & roof
        y = 0.6 + Math.random() * 0.7;
        x = (Math.random() - 0.5) * 1.3;
      } else if (streamBand < 0.6) {
        // Side intakes
        y = 0.35 + Math.random() * 0.45;
        x = (Math.random() > 0.5 ? 1 : -1) * (0.8 + Math.random() * 0.3);
      } else {
        // Underbody & diffuser
        y = 0.08 + Math.random() * 0.2;
        x = (Math.random() - 0.5) * 1.5;
      }

      const z = -4.0 + Math.random() * 8.0;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      offsets[i] = Math.random() * 10;
      spds[i] = 4.0 + Math.random() * 3.5;
    }

    return [pos, offsets, spds];
  }, [count]);

  useFrame((_, delta) => {
    if (!pointsRef.current || !active) return;
    const posArray = pointsRef.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < count; i++) {
      let z = posArray[i * 3 + 2];
      z += speeds[i] * delta * 2.5;

      // Wrap around from rear (+4) back to front (-4)
      if (z > 4.5) {
        z = -4.5;
      }

      posArray[i * 3 + 2] = z;

      // Adjust height y dynamically to follow aerodynamic car contours:
      // Front nose (-3.5 to -1.5) -> Hood/Roof (-1.5 to 0.8) -> Rear deck (0.8 to 3.0)
      const x = posArray[i * 3];
      if (Math.abs(x) < 0.9) {
        if (z > -3.5 && z < -1.0) {
          posArray[i * 3 + 1] = 0.35 + (z + 3.5) * 0.28;
        } else if (z >= -1.0 && z <= 0.8) {
          posArray[i * 3 + 1] = 1.05 - Math.pow(z / 1.5, 2) * 0.2;
        } else if (z > 0.8 && z < 3.2) {
          posArray[i * 3 + 1] = 0.85 - (z - 0.8) * 0.15;
        }
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  if (!active) return null;

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color="#38bdf8"
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Streamline ribbons across car center */}
      {[-0.6, -0.3, 0, 0.3, 0.6].map((xOffset, idx) => (
        <mesh key={idx} position={[xOffset, 0.8, 0]} rotation={[0, 0, 0]}>
          <boxGeometry args={[0.015, 0.005, 5.5]} />
          <meshBasicMaterial
            color="#38bdf8"
            transparent
            opacity={0.28}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
};
