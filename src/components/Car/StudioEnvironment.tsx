import React, { useMemo } from 'react';
import { Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { LightingTheme } from '../../types/car';

interface StudioEnvironmentProps {
  theme: LightingTheme;
  scrollProgress: number;
}

export const StudioEnvironment: React.FC<StudioEnvironmentProps> = ({
  theme,
  scrollProgress,
}) => {
  // Power chapter energy glow accent when scroll reaches section 05 (around 0.65-0.75)
  const isPowerChapter = scrollProgress >= 0.62 && scrollProgress <= 0.78;

  const lightingConfig = useMemo(() => {
    switch (theme) {
      case 'golden-sunset':
        return {
          envPreset: 'sunset' as const,
          mainLightColor: '#ffb366',
          rimLightColor: '#ff8844',
          ambientColor: '#2b1c14',
          ambientIntensity: 0.8,
          keyIntensity: 2.2,
          floorColor: '#0a0807',
          groundReflect: 0.45,
        };
      case 'tokyo-midnight':
        return {
          envPreset: 'night' as const,
          mainLightColor: '#4dc9ff',
          rimLightColor: '#ff007f',
          ambientColor: '#0a1020',
          ambientIntensity: 0.6,
          keyIntensity: 1.8,
          floorColor: '#030509',
          groundReflect: 0.65,
        };
      case 'alpine-day':
        return {
          envPreset: 'city' as const,
          mainLightColor: '#ffffff',
          rimLightColor: '#90cdf4',
          ambientColor: '#1a202c',
          ambientIntensity: 1.2,
          keyIntensity: 2.6,
          floorColor: '#080a0f',
          groundReflect: 0.35,
        };
      case 'studio-dark':
      default:
        return {
          envPreset: 'studio' as const,
          mainLightColor: '#ffffff',
          rimLightColor: '#f6ad55',
          ambientColor: '#0a0c10',
          ambientIntensity: 0.7,
          keyIntensity: 2.0,
          floorColor: '#040507',
          groundReflect: 0.5,
        };
    }
  }, [theme]);

  return (
    <>
      {/* HDR Environment Map for Realistic Surface Reflections */}
      <Environment preset={lightingConfig.envPreset} environmentIntensity={0.85} />

      {/* Ambient Fill */}
      <ambientLight
        color={lightingConfig.ambientColor}
        intensity={lightingConfig.ambientIntensity}
      />

      {/* Main Overhead Soft Key Light */}
      <directionalLight
        position={[3, 8, 4]}
        intensity={lightingConfig.keyIntensity}
        color={lightingConfig.mainLightColor}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0001}
      />

      {/* Front Nose Rim Spotlight */}
      <spotLight
        position={[-4, 3, -4]}
        angle={0.6}
        penumbra={0.8}
        intensity={2.4}
        color={lightingConfig.mainLightColor}
      />

      {/* Rear Shoulder & Diffuser Rim Spotlight */}
      <spotLight
        position={[4, 2.5, 4]}
        angle={0.5}
        penumbra={0.9}
        intensity={2.2}
        color={lightingConfig.rimLightColor}
      />

      {/* Left Silhouette Accent Light */}
      <pointLight position={[-5, 1.2, 0]} intensity={1.5} color={lightingConfig.mainLightColor} />

      {/* Power Chapter Photographic Engineering Studio Lighting */}
      {isPowerChapter && (
        <>
          {/* Focused Top Key Light on V12 Cylinder Heads & Intake Plenums */}
          <spotLight
            position={[0, 3.5, 0.5]}
            target-position={[0, 0.4, 0.5]}
            angle={0.45}
            penumbra={0.7}
            intensity={2.8}
            color="#f5f7fa"
          />
          {/* Raking Specular Rim Light along Titanium Exhaust & Machined Flanges */}
          <directionalLight
            position={[-2.5, 1.8, 1.2]}
            intensity={1.9}
            color="#e2e8f0"
          />
          {/* Opposite Bank Fill Light for Mechanical Depth */}
          <directionalLight
            position={[2.5, 1.6, 0.0]}
            intensity={1.5}
            color="#cbd5e1"
          />
        </>
      )}

      {/* Soft Contact Ground Shadow under Vehicle */}
      <ContactShadows
        position={[0, 0.001, 0]}
        opacity={0.85}
        scale={8.5}
        blur={2.0}
        far={3.0}
        color="#000000"
      />

      {/* Dark Reflective Studio Stage Ground Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.002, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial
          color={lightingConfig.floorColor}
          roughness={0.25}
          metalness={0.85}
          envMapIntensity={0.6}
        />
      </mesh>

      {/* Studio Radial Grid Rings Accent on Floor */}
      <group position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        {[2.5, 4.0, 5.8].map((radius, idx) => (
          <mesh key={idx}>
            <ringGeometry args={[radius - 0.015, radius, 64]} />
            <meshBasicMaterial
              color="#ffffff"
              transparent
              opacity={0.06 - idx * 0.015}
            />
          </mesh>
        ))}
      </group>
    </>
  );
};
