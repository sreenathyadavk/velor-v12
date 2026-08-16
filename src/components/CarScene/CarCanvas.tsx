import React, { useRef, useEffect } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { CarConfigState, CameraPreset } from '../../types/car';
import { CarModel } from './CarModel';
import { StudioStage } from './StudioStage';
import { AeroFlowLines } from './AeroFlowLines';

interface CarCanvasProps {
  config: CarConfigState;
  autoRotate?: boolean;
  interactive?: boolean;
  className?: string;
  onCanvasReady?: (canvasElement: HTMLCanvasElement) => void;
}

// Camera Preset coordinates
const CAMERA_PRESETS: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number]; fov: number }> = {
  'hero': { pos: [4.4, 1.7, 4.2], target: [0, 0.45, 0], fov: 38 },
  'front-three-quarter': { pos: [3.4, 1.3, -3.9], target: [0, 0.4, -0.5], fov: 36 },
  'profile': { pos: [5.6, 1.05, 0.1], target: [0, 0.45, 0], fov: 34 },
  'rear-diffuser': { pos: [-3.5, 1.25, 3.8], target: [0, 0.4, 0.6], fov: 38 },
  'cockpit': { pos: [-0.35, 1.12, 0.2], target: [-0.35, 0.85, -1.1], fov: 60 },
  'aerodynamics': { pos: [4.8, 2.6, 3.6], target: [0, 0.5, 0], fov: 38 },
  'top-down': { pos: [0.01, 7.8, 0.01], target: [0, 0, 0], fov: 35 },
};

const CameraAnimator: React.FC<{ preset: CameraPreset; isAero: boolean }> = ({ preset, isAero }) => {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);

  const activePreset = isAero ? 'aerodynamics' : preset;
  const targetConfig = CAMERA_PRESETS[activePreset] || CAMERA_PRESETS.hero;

  const currentPos = useRef(new THREE.Vector3(...targetConfig.pos));
  const currentTarget = useRef(new THREE.Vector3(...targetConfig.target));

  useEffect(() => {
    // When preset changes, update camera FOV
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = targetConfig.fov;
      camera.updateProjectionMatrix();
    }
  }, [preset, isAero, targetConfig, camera]);

  useFrame((_, delta) => {
    const targetPos = new THREE.Vector3(...targetConfig.pos);
    const targetLookAt = new THREE.Vector3(...targetConfig.target);

    // Smoothly interpolate camera position and target
    currentPos.current.lerp(targetPos, delta * 3.5);
    currentTarget.current.lerp(targetLookAt, delta * 3.5);

    camera.position.copy(currentPos.current);
    camera.lookAt(currentTarget.current);
  });

  return null;
};

const CanvasCaptureBridge: React.FC<{ onReady?: (c: HTMLCanvasElement) => void }> = ({ onReady }) => {
  const { gl } = useThree();
  useEffect(() => {
    if (onReady && gl.domElement) {
      onReady(gl.domElement);
    }
  }, [gl, onReady]);
  return null;
};

export const CarCanvas: React.FC<CarCanvasProps> = ({
  config,
  autoRotate = true,
  interactive = true,
  className = 'w-full h-full',
  onCanvasReady,
}) => {
  return (
    <div className={`relative ${className}`}>
      <Canvas
        shadows
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          preserveDrawingBuffer: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
        camera={{ position: [4.4, 1.7, 4.2], fov: 38 }}
        className="w-full h-full"
      >
        {/* Studio Lighting & Stage */}
        <StudioStage theme={config.lightingTheme} />

        {/* 3D Car Model */}
        <CarModel config={config} />

        {/* Aerodynamic Wind-Tunnel Streamlines */}
        <AeroFlowLines active={config.aeroFlowActive} />

        {/* Camera Transition Handler */}
        <CameraAnimator preset={config.cameraPreset} isAero={config.aeroFlowActive} />

        {/* Orbit Controls for User Drag & Interaction */}
        {interactive && (
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={2.5}
            maxDistance={8.5}
            minPolarAngle={Math.PI / 16}
            maxPolarAngle={Math.PI / 2.05}
            autoRotate={autoRotate && !config.aeroFlowActive && config.cameraPreset === 'hero'}
            autoRotateSpeed={0.5}
            dampingFactor={0.06}
            enableDamping
            target={[0, 0.45, 0]}
          />
        )}

        {/* Canvas DOM instance exporter for photo snapshot */}
        <CanvasCaptureBridge onReady={onCanvasReady} />
      </Canvas>
    </div>
  );
};
