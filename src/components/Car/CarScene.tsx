import React, { Suspense, useState, useRef, useEffect, useCallback } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Rotate3D, RefreshCw } from 'lucide-react';
import { CarConfigState } from '../../types/car';
import { CarModel } from './CarModel';
import { StudioEnvironment } from './StudioEnvironment';
import { AeroStreamlines } from './AeroStreamlines';
import { CameraController, CameraChoreographyState } from './CarCameraDirector';

interface CarSceneProps {
  config: CarConfigState;
  scrollProgress: number;
  interactiveControls: boolean;
  mouseParallax?: { x: number; y: number };
  onCanvasReady?: (canvas: HTMLCanvasElement) => void;
  selectedSubsystem?: number;
  onSelectSubsystem?: (index: number) => void;
  explodedProgress?: number;
}

// Inner canvas model controller to handle smooth lerping of user drag rotation
interface SceneModelControllerProps {
  config: CarConfigState;
  currentChoreography: CameraChoreographyState | null;
  interactiveControls: boolean;
  calculatedExplodedProgress: number;
  userRotationYTarget: number;
}

const SceneModelController: React.FC<SceneModelControllerProps> = ({
  config,
  currentChoreography,
  interactiveControls,
  calculatedExplodedProgress,
  userRotationYTarget,
}) => {
  const currentUserRotY = useRef(0);

  useFrame((_, delta) => {
    // Smoothly interpolate user manual rotation
    currentUserRotY.current = THREE.MathUtils.lerp(
      currentUserRotY.current,
      userRotationYTarget,
      delta * 8.0
    );
  });

  return (
    <CarModel
      config={config}
      modelRotationY={currentChoreography?.carRotY ?? 0}
      modelPositionX={currentChoreography?.carPosX ?? 0}
      modelPositionY={currentChoreography?.carPosY ?? 0}
      modelPositionZ={currentChoreography?.carPosZ ?? 0}
      userRotationY={currentUserRotY.current}
      idleFloat={!interactiveControls}
      explodedProgress={calculatedExplodedProgress}
    />
  );
};

export const CarScene: React.FC<CarSceneProps> = ({
  config,
  scrollProgress,
  interactiveControls,
  mouseParallax = { x: 0, y: 0 },
  onCanvasReady,
  selectedSubsystem = 0,
  onSelectSubsystem = () => {},
  explodedProgress: externalExplodedProgress,
}) => {
  const [currentChoreography, setCurrentChoreography] = useState<CameraChoreographyState | null>(null);
  const [userRotationYTarget, setUserRotationYTarget] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef<{ startX: number; startTarget: number; isDown: boolean }>({
    startX: 0,
    startTarget: 0,
    isDown: false,
  });

  // Aerodynamics active around scroll 0.20 to 0.35
  const isAeroActive = scrollProgress >= 0.20 && scrollProgress <= 0.35;
  const aeroOpacity = isAeroActive
    ? Math.min(1, Math.sin(((scrollProgress - 0.20) / 0.15) * Math.PI) * 1.4)
    : 0;

  // Technical chassis callouts active around scroll 0.70 to 0.85
  const isControlActive = scrollProgress >= 0.70 && scrollProgress <= 0.85;
  const controlOpacity = isControlActive
    ? Math.min(1, Math.sin(((scrollProgress - 0.70) / 0.15) * Math.PI) * 1.5)
    : 0;

  // Continuous Progressive Disassembly Calculation:
  // 0.00 -> 0.10: 0.0 (Assembled)
  // 0.10 -> 0.88: 0.0 -> 1.0 (Progressive disassembly through body, glass, interior, chassis, powertrain, wheels)
  // 0.88 -> 0.93: 1.0 (Full exploded technical climax)
  // 0.93 -> 0.96: 1.0 -> 0.0 (Smooth reassembly)
  // 0.96 -> 1.00: 0.0 (Assembled for configurator atelier & dossier)
  let calculatedExplodedProgress = 0;
  if (externalExplodedProgress !== undefined) {
    calculatedExplodedProgress = externalExplodedProgress;
  } else if (scrollProgress < 0.10) {
    calculatedExplodedProgress = 0;
  } else if (scrollProgress >= 0.10 && scrollProgress <= 0.88) {
    calculatedExplodedProgress = (scrollProgress - 0.10) / (0.88 - 0.10);
  } else if (scrollProgress > 0.88 && scrollProgress <= 0.93) {
    calculatedExplodedProgress = 1.0;
  } else if (scrollProgress > 0.93 && scrollProgress <= 0.96) {
    calculatedExplodedProgress = 1.0 - (scrollProgress - 0.93) / (0.96 - 0.93);
  } else {
    calculatedExplodedProgress = 0;
  }

  // Pointer drag event handlers for continuous 360° vehicle rotation
  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    // Only trigger drag if clicking the background / not interacting with buttons or inputs
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('a') || target.closest('input') || target.closest('select')) {
      return;
    }

    dragStartRef.current = {
      startX: e.clientX,
      startTarget: userRotationYTarget,
      isDown: true,
    };
    setIsDragging(true);
    if (!hasInteracted) setHasInteracted(true);
  }, [userRotationYTarget, hasInteracted]);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!dragStartRef.current.isDown) return;
      const deltaX = e.clientX - dragStartRef.current.startX;
      // Sensitivity: 0.007 rad per pixel
      const newTarget = dragStartRef.current.startTarget + deltaX * 0.007;
      setUserRotationYTarget(newTarget);
    };

    const handlePointerUp = () => {
      if (dragStartRef.current.isDown) {
        dragStartRef.current.isDown = false;
        setIsDragging(false);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointercancel', handlePointerUp, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, []);

  const handleResetRotation = (e: React.MouseEvent) => {
    e.stopPropagation();
    setUserRotationYTarget(0);
  };

  return (
    <div
      className={`w-full h-full relative select-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      onPointerDown={handlePointerDown}
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          preserveDrawingBuffer: true,
        }}
        onCreated={({ gl }) => {
          if (onCanvasReady) {
            onCanvasReady(gl.domElement);
          }
        }}
        className="w-full h-full"
      >
        <Suspense fallback={null}>
          {/* Virtual Camera Choreography Director */}
          <CameraController
            scrollProgress={scrollProgress}
            interactiveControls={interactiveControls}
            mouseParallax={mouseParallax}
            onStateUpdate={setCurrentChoreography}
          />

          {/* Luxury Studio Environment & Lighting */}
          <StudioEnvironment
            theme={config.lightingTheme}
            scrollProgress={scrollProgress}
          />

          {/* Real GLB Automotive Model with Continuous Disassembly & Dual-Layer Rotation */}
          <SceneModelController
            config={config}
            currentChoreography={currentChoreography}
            interactiveControls={interactiveControls}
            calculatedExplodedProgress={calculatedExplodedProgress}
            userRotationYTarget={userRotationYTarget}
          />

          {/* Aerodynamics Wind Tunnel Streamlines */}
          <AeroStreamlines
            active={isAeroActive || config.aeroFlowActive}
            opacity={config.aeroFlowActive ? 1.0 : aeroOpacity}
          />
        </Suspense>
      </Canvas>

      {/* Subtle Drag Indicator / Reset Rotation Control */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex items-center space-x-2 pointer-events-auto">
        <div
          className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-neutral-300 transition-all ${
            isDragging ? 'border-amber-400/60 text-white' : ''
          }`}
        >
          <Rotate3D size={13} className="text-amber-400 animate-pulse" />
          <span className="font-space text-[9px] tracking-[0.2em] uppercase font-medium">
            DRAG TO ROTATE 360°
          </span>
        </div>

        {Math.abs(userRotationYTarget) > 0.05 && (
          <button
            onClick={handleResetRotation}
            className="flex items-center space-x-1 px-2.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 hover:border-amber-400 text-neutral-400 hover:text-white text-[9px] font-space tracking-wider uppercase transition-colors cursor-pointer"
            title="Reset to camera choreography orientation"
          >
            <RefreshCw size={11} />
            <span>RESET</span>
          </button>
        )}
      </div>
    </div>
  );
};
