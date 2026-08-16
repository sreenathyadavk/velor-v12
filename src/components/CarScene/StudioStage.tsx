import React from 'react';
import { ContactShadows } from '@react-three/drei';
import { LightingTheme } from '../../types/car';

interface StudioStageProps {
  theme: LightingTheme;
}

export const StudioStage: React.FC<StudioStageProps> = ({ theme }) => {
  // Theme-specific lighting setups
  const lightingParams = React.useMemo(() => {
    switch (theme) {
      case 'golden-sunset':
        return {
          ambientIntensity: 0.8,
          ambientColor: '#fed7aa',
          mainLightColor: '#f97316',
          mainLightIntensity: 3.2,
          mainLightPos: [7, 6, 5] as [number, number, number],
          fillLightColor: '#fbbf24',
          fillLightIntensity: 2.0,
          rimLightColor: '#ea580c',
          rimLightIntensity: 3.5,
          floorColor: '#120f0c',
          fogColor: '#18110b',
        };
      case 'tokyo-midnight':
        return {
          ambientIntensity: 0.4,
          ambientColor: '#0c1a2e',
          mainLightColor: '#38bdf8',
          mainLightIntensity: 2.8,
          mainLightPos: [6, 5, -4] as [number, number, number],
          fillLightColor: '#ec4899',
          fillLightIntensity: 2.4,
          rimLightColor: '#06b6d4',
          rimLightIntensity: 4.0,
          floorColor: '#05070a',
          fogColor: '#040608',
        };
      case 'alpine-day':
        return {
          ambientIntensity: 1.4,
          ambientColor: '#f0f9ff',
          mainLightColor: '#ffffff',
          mainLightIntensity: 3.5,
          mainLightPos: [5, 10, 4] as [number, number, number],
          fillLightColor: '#bae6fd',
          fillLightIntensity: 1.8,
          rimLightColor: '#ffffff',
          rimLightIntensity: 2.2,
          floorColor: '#1a1e24',
          fogColor: '#13171d',
        };
      case 'studio-dark':
      default:
        return {
          ambientIntensity: 0.6,
          ambientColor: '#1e293b',
          mainLightColor: '#ffffff',
          mainLightIntensity: 2.8,
          mainLightPos: [6, 8, 4] as [number, number, number],
          fillLightColor: '#94a3b8',
          fillLightIntensity: 1.5,
          rimLightColor: '#d4a359',
          rimLightIntensity: 3.0,
          floorColor: '#07090c',
          fogColor: '#050608',
        };
    }
  }, [theme]);

  return (
    <>
      {/* Fog for Atmospheric Depth */}
      <color attach="background" args={[lightingParams.fogColor]} />
      <fog attach="fog" args={[lightingParams.fogColor, 8, 28]} />

      {/* Ambient Lighting */}
      <ambientLight
        color={lightingParams.ambientColor}
        intensity={lightingParams.ambientIntensity}
      />

      {/* Primary Key Spotlight */}
      <spotLight
        position={lightingParams.mainLightPos}
        angle={0.65}
        penumbra={0.6}
        intensity={lightingParams.mainLightIntensity * 8}
        color={lightingParams.mainLightColor}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0001}
      />

      {/* Secondary Fill Light */}
      <directionalLight
        position={[-6, 4, -4]}
        intensity={lightingParams.fillLightIntensity}
        color={lightingParams.fillLightColor}
      />

      {/* Rear High-Chroma Rim Light (Sculpting vehicle silhouette) */}
      <spotLight
        position={[0, 6, 8]}
        angle={0.7}
        penumbra={0.8}
        intensity={lightingParams.rimLightIntensity * 5}
        color={lightingParams.rimLightColor}
      />

      {/* Overhead Studio Softbox Diffuser Strip */}
      <mesh position={[0, 5.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4, 8]} />
        <meshBasicMaterial color="#ffffff" opacity={0.35} transparent />
      </mesh>

      {/* Contact Shadows on Floor */}
      <ContactShadows
        position={[0, 0, 0]}
        opacity={0.85}
        scale={12}
        blur={1.8}
        far={4.5}
        resolution={1024}
        color="#000000"
      />

      {/* Studio Floor with Subtle Radial Reflective Ring */}
      <mesh position={[0, -0.005, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[18, 64]} />
        <meshStandardMaterial
          color={lightingParams.floorColor}
          roughness={0.45}
          metalness={0.5}
        />
      </mesh>

      {/* Concentric Precision Measurement Circle Ring on Floor */}
      <mesh position={[0, 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.8, 3.82, 64]} />
        <meshBasicMaterial color="#ffffff" opacity={0.08} transparent />
      </mesh>
      <mesh position={[0, 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.2, 5.21, 64]} />
        <meshBasicMaterial color="#ffffff" opacity={0.04} transparent />
      </mesh>
    </>
  );
};
