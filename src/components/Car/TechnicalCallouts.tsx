import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { Disc, Layers, Sliders, Shield } from 'lucide-react';

export interface CalloutItem {
  id: string;
  title: string;
  subtitle: string;
  metric: string;
  position: [number, number, number];
  icon: any;
}

export const CALLOUT_SUBSYSTEMS: CalloutItem[] = [
  {
    id: 'braking',
    title: '420MM CARBON CERAMIC',
    subtitle: '10-Piston Monobloc Deceleration',
    metric: '100–0 in 28.5m',
    position: [0.95, 0.42, 1.42], // Front-right wheel brake caliper
    icon: Disc,
  },
  {
    id: 'suspension',
    title: 'MAGNETORHEOLOGICAL PUSHROD',
    subtitle: 'Active 1,000 Hz Inboard Damping',
    metric: '0.02s Reaction',
    position: [0.45, 0.62, 0.35], // Inboard front chassis suspension
    icon: Layers,
  },
  {
    id: 'grip',
    title: 'E-DIFF TORQUE VECTORING',
    subtitle: 'Millisecond Lateral Yaw Bias',
    metric: '1.45G Lateral',
    position: [-0.65, 0.42, -1.35], // Rear differential / axle
    icon: Sliders,
  },
  {
    id: 'balance',
    title: 'CARBON MONOCOQUE TUB',
    subtitle: 'Autoclave Cured 4K Composite',
    metric: '65,000 Nm/°',
    position: [0.0, 0.92, -0.1], // Central roof / monocoque cell
    icon: Shield,
  },
];

interface TechnicalCalloutsProps {
  active: boolean;
  opacity?: number;
  selectedIndex: number;
  onSelectIndex: (index: number) => void;
  carPosX?: number;
  carPosY?: number;
  carPosZ?: number;
  carRotY?: number;
}

export const TechnicalCallouts: React.FC<TechnicalCalloutsProps> = ({
  active,
  opacity = 1.0,
  selectedIndex,
  onSelectIndex,
  carPosX = 0,
  carPosY = 0,
  carPosZ = 0,
  carRotY = 0,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, carPosX, delta * 3.5);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, carPosY, delta * 3.5);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, carPosZ, delta * 3.5);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, carRotY, delta * 4.0);
    }
  });

  if (!active && opacity <= 0.01) return null;

  return (
    <group ref={groupRef} visible={active || opacity > 0.01}>
      {CALLOUT_SUBSYSTEMS.map((item, idx) => {
        const isSelected = selectedIndex === idx;
        const Icon = item.icon;

        return (
          <group key={item.id} position={item.position}>
            {/* Pulsing 3D Anchor Point Pin */}
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onSelectIndex(idx);
              }}
            >
              <sphereGeometry args={[isSelected ? 0.045 : 0.03, 16, 16]} />
              <meshBasicMaterial
                color={isSelected ? '#f59e0b' : '#38bdf8'}
                transparent
                opacity={opacity}
              />
            </mesh>

            {/* Glowing Ring Around Pin */}
            <mesh
              rotation={[-Math.PI / 2, 0, 0]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectIndex(idx);
              }}
            >
              <ringGeometry args={[isSelected ? 0.06 : 0.04, isSelected ? 0.08 : 0.05, 32]} />
              <meshBasicMaterial
                color={isSelected ? '#f59e0b' : '#38bdf8'}
                transparent
                opacity={isSelected ? 0.8 * opacity : 0.4 * opacity}
                side={THREE.DoubleSide}
              />
            </mesh>

            {/* Projected HTML Technical HUD Label */}
            <Html
              center
              distanceFactor={9}
              style={{
                opacity,
                transition: 'opacity 0.3s ease, transform 0.3s ease',
                pointerEvents: 'auto',
              }}
            >
              {isSelected ? (
                /* Focused Active Pin - Highlighted and prominent */
                <div
                  onClick={() => onSelectIndex(idx)}
                  className="cursor-pointer flex items-center space-x-2.5 bg-black/90 backdrop-blur-md border border-amber-400/80 px-3 py-1.5 rounded-xl shadow-[0_0_20px_rgba(245,158,11,0.35)] transform -translate-y-8 whitespace-nowrap select-none"
                >
                  <div className="w-5 h-5 rounded-lg bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-amber-400 shrink-0">
                    <Icon size={12} />
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="font-space text-[10px] font-bold text-white uppercase tracking-wider">
                      {item.title}
                    </span>
                    <span className="text-[9px] font-space font-bold text-amber-400 bg-amber-400/15 px-1.5 py-0.5 rounded">
                      {item.metric}
                    </span>
                  </div>
                </div>
              ) : (
                /* Inactive Pin - Sleek Minimal Pill without covering others */
                <button
                  onClick={() => onSelectIndex(idx)}
                  className="cursor-pointer flex items-center space-x-1.5 bg-black/75 hover:bg-black/90 backdrop-blur-sm border border-cyan-400/40 hover:border-amber-400/60 px-2 py-1 rounded-full shadow-lg transform -translate-y-6 transition-all hover:scale-105 whitespace-nowrap select-none"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                  <span className="font-space text-[9px] text-neutral-300 hover:text-white uppercase font-semibold">
                    {item.title.split(' ')[0]}
                  </span>
                </button>
              )}
            </Html>
          </group>
        );
      })}
    </group>
  );
};
