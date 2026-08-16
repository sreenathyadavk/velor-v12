import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

export interface ExplodedCallout {
  id: string;
  title: string;
  subtitle: string;
  position: [number, number, number];
  minExploded: number;
  maxExploded: number;
  lineDirection: 'left' | 'right';
}

const EXPLODED_CALLOUTS: ExplodedCallout[] = [
  {
    id: 'brakes',
    title: 'CARBON CERAMIC BRAKES',
    subtitle: '420mm 10-Piston Caliper',
    position: [1.15, 0.42, 1.45],
    minExploded: 0.25,
    maxExploded: 0.95,
    lineDirection: 'right',
  },
  {
    id: 'suspension',
    title: 'ADAPTIVE SUSPENSION',
    subtitle: 'Magnetorheological Pushrod',
    position: [0.65, 0.65, 0.45],
    minExploded: 0.35,
    maxExploded: 0.95,
    lineDirection: 'right',
  },
  {
    id: 'chassis',
    title: 'MONOCOQUE CHASSIS',
    subtitle: '65,000 Nm/° Carbon Tub',
    position: [-0.1, 0.9, 0.05],
    minExploded: 0.45,
    maxExploded: 0.95,
    lineDirection: 'left',
  },
  {
    id: 'engine',
    title: 'V12 POWERTRAIN',
    subtitle: '6.5L Atmospheric • 820 HP',
    position: [-0.65, 0.6, -0.65],
    minExploded: 0.55,
    maxExploded: 0.95,
    lineDirection: 'left',
  },
];

interface ExplodedCalloutsProps {
  explodedProgress: number;
  carPosX?: number;
  carPosY?: number;
  carPosZ?: number;
  carRotY?: number;
}

export const ExplodedCallouts: React.FC<ExplodedCalloutsProps> = ({
  explodedProgress,
  carPosX = 0,
  carPosY = 0,
  carPosZ = 0,
  carRotY = 0,
}) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, carPosX, delta * 3.5);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, carPosY, delta * 3.5);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, carPosZ, delta * 3.5);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, carRotY, delta * 4.0);
    }
  });

  if (explodedProgress <= 0.05) return null;

  return (
    <group ref={groupRef} visible={explodedProgress > 0.05}>
      {EXPLODED_CALLOUTS.map((item) => {
        const isVisible =
          explodedProgress >= item.minExploded && explodedProgress <= item.maxExploded;
        const opacity = isVisible
          ? Math.min(
              1,
              (explodedProgress - item.minExploded) * 4,
              (item.maxExploded - explodedProgress) * 5
            )
          : 0;

        if (opacity <= 0.01) return null;

        return (
          <group key={item.id} position={item.position}>
            {/* 3D Anchor Node Dot */}
            <mesh>
              <sphereGeometry args={[0.025, 16, 16]} />
              <meshBasicMaterial color="#f59e0b" transparent opacity={opacity} />
            </mesh>

            {/* Glowing Accent Ring */}
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.035, 0.045, 24]} />
              <meshBasicMaterial
                color="#f59e0b"
                transparent
                opacity={0.6 * opacity}
                side={THREE.DoubleSide}
              />
            </mesh>

            {/* Projected Minimal Technical Label with Line */}
            <Html
              center
              distanceFactor={8.5}
              style={{
                opacity,
                transition: 'opacity 0.25s ease-out, transform 0.25s ease-out',
                pointerEvents: 'none',
              }}
            >
              <div
                className={`flex items-center space-x-2 select-none ${
                  item.lineDirection === 'left' ? 'flex-row-reverse space-x-reverse -translate-x-12' : 'translate-x-12'
                }`}
              >
                {/* Thin Leader Line */}
                <div className="flex items-center">
                  <div className="w-8 h-[1px] bg-gradient-to-r from-amber-400/80 to-amber-400/20" />
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                </div>

                {/* Minimal Label Card */}
                <div className="bg-black/85 backdrop-blur-md border border-amber-400/40 px-2.5 py-1 rounded-lg shadow-lg whitespace-nowrap">
                  <span className="font-space text-[10px] font-bold text-white uppercase tracking-wider block">
                    {item.title}
                  </span>
                  <span className="font-space text-[8px] text-amber-400 uppercase tracking-widest block font-medium">
                    {item.subtitle}
                  </span>
                </div>
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
};
