import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface AeroStreamlinesProps {
  active: boolean;
  opacity?: number;
}

export const AeroStreamlines: React.FC<AeroStreamlinesProps> = ({ active, opacity = 1.0 }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const linesGroupRef = useRef<THREE.Group>(null);

  // Generate aerodynamic flow streamline curves over vehicle hood, roof, and side aero tunnels
  const streamlinesData = useMemo(() => {
    const lines: THREE.Vector3[][] = [];
    const count = 18;

    for (let i = 0; i < count; i++) {
      const xOffset = (i / (count - 1) - 0.5) * 1.7;
      const heightBase = 0.25 + Math.cos((i / count) * Math.PI) * 0.15;
      const pts: THREE.Vector3[] = [];

      // Streamline points flowing from front (+Z) to rear (-Z)
      const numPts = 24;
      for (let j = 0; j < numPts; j++) {
        const t = j / (numPts - 1);
        const z = 3.5 - t * 7.0; // from z=3.5 (front) to z=-3.5 (rear)

        // Hood and windshield contour arc
        let y = heightBase;
        if (z > 1.2) {
          y = heightBase + (3.5 - z) * 0.12;
        } else if (z > -0.5 && z <= 1.2) {
          y = heightBase + 0.35 + (1.2 - z) * 0.22;
        } else if (z > -1.8 && z <= -0.5) {
          y = heightBase + 0.72 - (z + 0.5) * 0.08;
        } else {
          y = heightBase + 0.45 - (-1.8 - z) * 0.12;
        }

        // Slight side vortex deviation around cockpit
        const lateralSpread = Math.abs(xOffset) > 0.4 ? 1.0 + Math.sin(t * Math.PI) * 0.18 : 1.0;
        const x = xOffset * lateralSpread;

        pts.push(new THREE.Vector3(x, y, z));
      }
      lines.push(pts);
    }

    return lines;
  }, []);

  // Generate particle positions along streamlines
  const particleCount = 280;
  const particles = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    const lineIndices = new Int32Array(particleCount);
    const lineOffsets = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      lineIndices[i] = Math.floor(Math.random() * streamlinesData.length);
      lineOffsets[i] = Math.random();
      speeds[i] = 0.4 + Math.random() * 0.6;
    }

    return { positions, speeds, lineIndices, lineOffsets };
  }, [streamlinesData]);

  // Animate particles along curves
  useFrame((_, delta) => {
    if (!active && opacity <= 0.01) return;

    if (pointsRef.current) {
      const posAttr = pointsRef.current.geometry.attributes.position;
      const arr = posAttr.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        particles.lineOffsets[i] += delta * particles.speeds[i] * 0.9;
        if (particles.lineOffsets[i] > 1.0) {
          particles.lineOffsets[i] = 0.0;
        }

        const curvePts = streamlinesData[particles.lineIndices[i]];
        const t = particles.lineOffsets[i];
        const indexFloat = t * (curvePts.length - 1);
        const idx = Math.min(Math.floor(indexFloat), curvePts.length - 2);
        const frac = indexFloat - idx;

        const p1 = curvePts[idx];
        const p2 = curvePts[idx + 1];

        arr[i * 3] = p1.x + (p2.x - p1.x) * frac;
        arr[i * 3 + 1] = p1.y + (p2.y - p1.y) * frac;
        arr[i * 3 + 2] = p1.z + (p2.z - p1.z) * frac;
      }
      posAttr.needsUpdate = true;
    }
  });

  if (!active && opacity <= 0.01) return null;

  return (
    <group visible={active || opacity > 0.01}>
      {/* Streamline Flow Line Ribbons */}
      <group ref={linesGroupRef}>
        {streamlinesData.map((pts, idx) => {
          const geometry = new THREE.BufferGeometry().setFromPoints(pts);
          return (
            <primitive key={idx} object={new THREE.Line(
              geometry,
              new THREE.LineBasicMaterial({
                color: idx % 2 === 0 ? '#38bdf8' : '#67e8f9',
                transparent: true,
                opacity: 0.28 * opacity,
                blending: THREE.AdditiveBlending,
              })
            )} />
          );
        })}
      </group>

      {/* Aerodynamic Flow Particle Points */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particles.positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color="#38bdf8"
          transparent
          opacity={0.85 * opacity}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
};
