import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

export interface CameraChoreographyState {
  posX: number;
  posY: number;
  posZ: number;
  targetX: number;
  targetY: number;
  targetZ: number;
  fov: number;
  carRotY: number;
  carPosX: number;
  carPosY: number;
  carPosZ: number;
}

// Stage keyframe definitions mapped to scroll progress [0.0 to 1.0]
// STRICT EXTERIOR CINEMATOGRAPHY: Camera remains outside at 4.2 - 5.4 units distance
export const CAMERA_KEYFRAMES: { progress: number; state: CameraChoreographyState }[] = [
  {
    progress: 0.0, // 00 INTRO: Assembled three-quarter front hero
    state: {
      posX: 4.6,
      posY: 1.4,
      posZ: 4.2,
      targetX: 0,
      targetY: 0.45,
      targetZ: 0,
      fov: 36,
      carRotY: 0,
      carPosX: 0.3,
      carPosY: 0,
      carPosZ: 0,
    },
  },
  {
    progress: 0.12, // 01 DESIGN / BODY OPENS: Slightly elevated three-quarter front
    state: {
      posX: 4.2,
      posY: 1.6,
      posZ: 3.8,
      targetX: 0,
      targetY: 0.48,
      targetZ: 0,
      fov: 35,
      carRotY: -0.25,
      carPosX: 0.15,
      carPosY: 0,
      carPosZ: 0,
    },
  },
  {
    progress: 0.25, // 02 PERFORMANCE / GLASS SEPARATION: Side profile three-quarter
    state: {
      posX: 4.8,
      posY: 1.5,
      posZ: 1.8,
      targetX: 0,
      targetY: 0.45,
      targetZ: 0,
      fov: 34,
      carRotY: -0.55,
      carPosX: -0.2,
      carPosY: 0,
      carPosZ: 0,
    },
  },
  {
    progress: 0.38, // 03 INTERIOR REVEAL: Elevated side angle showing cabin without entering
    state: {
      posX: 3.6,
      posY: 2.2,
      posZ: 3.2,
      targetX: 0,
      targetY: 0.52,
      targetZ: 0,
      fov: 34,
      carRotY: -0.4,
      carPosX: 0.1,
      carPosY: 0,
      carPosZ: 0,
    },
  },
  {
    progress: 0.50, // 04 CHASSIS STRUCTURE: Elevated perspective observing structural core
    state: {
      posX: 4.4,
      posY: 2.3,
      posZ: 2.8,
      targetX: 0,
      targetY: 0.45,
      targetZ: 0,
      fov: 35,
      carRotY: -0.3,
      carPosX: 0.2,
      carPosY: 0,
      carPosZ: 0,
    },
  },
  {
    progress: 0.63, // 05 POWERTRAIN / V12 HEART: Mid-rear technical three-quarter view
    state: {
      posX: -3.8,
      posY: 1.8,
      posZ: 3.8,
      targetX: 0,
      targetY: 0.48,
      targetZ: 0,
      fov: 34,
      carRotY: 0.65,
      carPosX: 0.15,
      carPosY: 0,
      carPosZ: 0,
    },
  },
  {
    progress: 0.75, // 06 DYNAMICS / WHEELS & BRAKES: Low-slung dynamic quarter
    state: {
      posX: 4.4,
      posY: 1.3,
      posZ: 3.6,
      targetX: 0,
      targetY: 0.42,
      targetZ: 0,
      fov: 34,
      carRotY: -0.45,
      carPosX: -0.15,
      carPosY: 0,
      carPosZ: 0,
    },
  },
  {
    progress: 0.88, // 07 FULL EXPLODED VIEW: Wide elevated three-quarter master technical view
    state: {
      posX: 5.2,
      posY: 2.5,
      posZ: 4.6,
      targetX: 0,
      targetY: 0.45,
      targetZ: 0,
      fov: 38,
      carRotY: -0.2,
      carPosX: 0,
      carPosY: 0,
      carPosZ: 0,
    },
  },
  {
    progress: 0.94, // 08 REASSEMBLED & ATELIER CONFIGURATOR: Clean studio beauty composition
    state: {
      posX: 4.6,
      posY: 1.45,
      posZ: 4.0,
      targetX: 0,
      targetY: 0.45,
      targetZ: 0,
      fov: 36,
      carRotY: -0.15,
      carPosX: -0.35, // Docked slightly left to balance right configurator drawer
      carPosY: 0,
      carPosZ: 0,
    },
  },
  {
    progress: 1.0, // 09 FINAL DOSSIER / PORTFOLIO CASE STUDY: Centered dramatic studio hero
    state: {
      posX: 4.8,
      posY: 1.4,
      posZ: 4.2,
      targetX: 0,
      targetY: 0.45,
      targetZ: 0,
      fov: 36,
      carRotY: 0,
      carPosX: 0,
      carPosY: 0,
      carPosZ: 0,
    },
  },
];

/**
 * Interpolates camera parameters smoothly between keyframes
 */
export function interpolateCameraState(progress: number): CameraChoreographyState {
  const p = Math.max(0, Math.min(1, progress));

  // Find bounding keyframes
  let prev = CAMERA_KEYFRAMES[0];
  let next = CAMERA_KEYFRAMES[CAMERA_KEYFRAMES.length - 1];

  for (let i = 0; i < CAMERA_KEYFRAMES.length - 1; i++) {
    if (p >= CAMERA_KEYFRAMES[i].progress && p <= CAMERA_KEYFRAMES[i + 1].progress) {
      prev = CAMERA_KEYFRAMES[i];
      next = CAMERA_KEYFRAMES[i + 1];
      break;
    }
  }

  const span = next.progress - prev.progress;
  const localT = span === 0 ? 0 : (p - prev.progress) / span;

  // Smooth sinusoidal ease
  const easeT = Math.sin((localT * Math.PI) / 2);

  const lerp = (a: number, b: number) => a + (b - a) * easeT;

  return {
    posX: lerp(prev.state.posX, next.state.posX),
    posY: lerp(prev.state.posY, next.state.posY),
    posZ: lerp(prev.state.posZ, next.state.posZ),
    targetX: lerp(prev.state.targetX, next.state.targetX),
    targetY: lerp(prev.state.targetY, next.state.targetY),
    targetZ: lerp(prev.state.targetZ, next.state.targetZ),
    fov: lerp(prev.state.fov, next.state.fov),
    carRotY: lerp(prev.state.carRotY, next.state.carRotY),
    carPosX: lerp(prev.state.carPosX, next.state.carPosX),
    carPosY: lerp(prev.state.carPosY, next.state.carPosY),
    carPosZ: lerp(prev.state.carPosZ, next.state.carPosZ),
  };
}

interface CameraControllerProps {
  scrollProgress: number;
  interactiveControls: boolean;
  mouseParallax?: { x: number; y: number };
  onStateUpdate?: (state: CameraChoreographyState) => void;
}

export const CameraController: React.FC<CameraControllerProps> = ({
  scrollProgress,
  interactiveControls,
  mouseParallax = { x: 0, y: 0 },
  onStateUpdate,
}) => {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const orbitRef = useRef<any>(null);
  const { set } = useThree();

  const currentTarget = useRef(new THREE.Vector3(0, 0.45, 0));
  const currentPos = useRef(new THREE.Vector3(4.6, 1.4, 4.2));

  useEffect(() => {
    if (cameraRef.current) {
      set({ camera: cameraRef.current });
    }
  }, [set]);

  useFrame((_, delta) => {
    if (interactiveControls) return;

    const state = interpolateCameraState(scrollProgress);
    if (onStateUpdate) onStateUpdate(state);

    if (cameraRef.current) {
      // Subtle desktop mouse parallax (damped so it never passes inside)
      const parallaxX = mouseParallax.x * 0.12;
      const parallaxY = -mouseParallax.y * 0.08;

      const targetX = state.posX + parallaxX;
      const targetY = state.posY + parallaxY;
      const targetZ = state.posZ;

      currentPos.current.x = THREE.MathUtils.lerp(currentPos.current.x, targetX, delta * 3.5);
      currentPos.current.y = THREE.MathUtils.lerp(currentPos.current.y, targetY, delta * 3.5);
      currentPos.current.z = THREE.MathUtils.lerp(currentPos.current.z, targetZ, delta * 3.5);

      currentTarget.current.x = THREE.MathUtils.lerp(currentTarget.current.x, state.targetX, delta * 4.0);
      currentTarget.current.y = THREE.MathUtils.lerp(currentTarget.current.y, state.targetY, delta * 4.0);
      currentTarget.current.z = THREE.MathUtils.lerp(currentTarget.current.z, state.targetZ, delta * 4.0);

      cameraRef.current.position.copy(currentPos.current);
      cameraRef.current.lookAt(currentTarget.current);

      cameraRef.current.fov = THREE.MathUtils.lerp(cameraRef.current.fov, state.fov, delta * 3.0);
      cameraRef.current.updateProjectionMatrix();
    }
  });

  return (
    <>
      <PerspectiveCamera
        ref={cameraRef}
        makeDefault
        position={[4.6, 1.4, 4.2]}
        fov={36}
        near={0.1}
        far={100}
      />
      {interactiveControls && (
        <OrbitControls
          ref={orbitRef}
          enablePan={false}
          enableZoom={true}
          minDistance={3.2}
          maxDistance={7.0}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.05}
          target={[0, 0.45, 0]}
        />
      )}
    </>
  );
};
