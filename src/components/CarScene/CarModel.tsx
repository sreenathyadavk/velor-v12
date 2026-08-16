import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CarConfigState } from '../../types/car';

interface CarModelProps {
  config: CarConfigState;
}

export const CarModel: React.FC<CarModelProps> = ({ config }) => {
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);
  const rearWingRef = useRef<THREE.Group>(null);
  const wheelsRef = useRef<THREE.Group[]>([]);

  // Smooth color interpolation for body paint
  const targetColor = useMemo(() => new THREE.Color(config.paint.colorHex), [config.paint.colorHex]);
  const currentColor = useRef(new THREE.Color(config.paint.colorHex));

  // Wheels spin slightly during idle or camera movement
  useFrame((_, delta) => {
    // Smoothly lerp paint color
    currentColor.current.lerp(targetColor, delta * 6);

    // Animate Scissor Doors
    const targetDoorRot = config.doorsOpen ? 0.95 : 0.0;
    if (leftDoorRef.current) {
      leftDoorRef.current.rotation.z = THREE.MathUtils.lerp(leftDoorRef.current.rotation.z, targetDoorRot, delta * 5);
      leftDoorRef.current.rotation.y = THREE.MathUtils.lerp(leftDoorRef.current.rotation.y, config.doorsOpen ? 0.35 : 0.0, delta * 5);
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.rotation.z = THREE.MathUtils.lerp(rightDoorRef.current.rotation.z, -targetDoorRot, delta * 5);
      rightDoorRef.current.rotation.y = THREE.MathUtils.lerp(rightDoorRef.current.rotation.y, config.doorsOpen ? -0.35 : 0.0, delta * 5);
    }

    // Animate Active Rear Aerofoil Wing
    const targetWingY = config.wingDeployed ? 0.92 : 0.72;
    const targetWingPitch = config.wingDeployed ? 0.22 : 0.04;
    if (rearWingRef.current) {
      rearWingRef.current.position.y = THREE.MathUtils.lerp(rearWingRef.current.position.y, targetWingY, delta * 4);
      rearWingRef.current.rotation.x = THREE.MathUtils.lerp(rearWingRef.current.rotation.x, targetWingPitch, delta * 4);
    }
  });

  // Carbon Fiber Material
  const carbonMaterial = useMemo(() => {
    const isMatte = config.carbonPkg.finish === 'Matte Twill Weave';
    const isBody = config.carbonPkg.finish === 'Body Color';
    if (isBody) {
      return new THREE.MeshPhysicalMaterial({
        color: config.paint.colorHex,
        metalness: config.paint.metalness,
        roughness: config.paint.roughness,
        clearcoat: config.paint.clearcoat,
      });
    }
    return new THREE.MeshStandardMaterial({
      color: isMatte ? '#1a1b1e' : '#111215',
      roughness: isMatte ? 0.65 : 0.25,
      metalness: 0.2,
    });
  }, [config.carbonPkg.finish, config.paint]);

  // Window Glass Material
  const glassMaterial = useMemo(() => {
    const tintOpacity = config.windowTint === 'privacy-dark' ? 0.92 : config.windowTint === 'light-smoke' ? 0.65 : 0.25;
    return new THREE.MeshPhysicalMaterial({
      color: '#080c14',
      metalness: 0.1,
      roughness: 0.05,
      transmission: 0.85,
      thickness: 0.5,
      transparent: true,
      opacity: tintOpacity,
      reflectivity: 0.9,
    });
  }, [config.windowTint]);

  // Caliper Material
  const caliperMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: config.caliper.colorHex,
      metalness: 0.75,
      roughness: 0.25,
    });
  }, [config.caliper.colorHex]);

  // Interior Material
  const interiorPrimaryMat = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: config.interior.primaryColor,
      roughness: 0.8,
      metalness: 0.1,
    });
  }, [config.interior.primaryColor]);

  const interiorSecondaryMat = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: config.interior.secondaryColor,
      roughness: 0.7,
      metalness: 0.2,
    });
  }, [config.interior.secondaryColor]);

  // Tire Rubber Material
  const tireMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: '#151618',
      roughness: 0.85,
      metalness: 0.05,
    });
  }, []);

  // Brake Rotor Material (Cross-drilled carbon ceramic)
  const brakeRotorMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: '#71717a',
      roughness: 0.35,
      metalness: 0.85,
    });
  }, []);

  // Chrome / Titanium Exhaust Material
  const exhaustMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: '#a1a1aa',
      roughness: 0.15,
      metalness: 0.95,
    });
  }, []);

  // Wheel Spokes based on Style
  const renderWheelMesh = (wheelIndex: number) => {
    const isFront = wheelIndex < 2;
    const radius = isFront ? 0.36 : 0.39;
    const width = isFront ? 0.28 : 0.34;
    const spokeCount = config.wheel.spokeCount;

    return (
      <group>
        {/* Tire */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[radius, radius, width, 32]} />
          <primitive object={tireMaterial} attach="material" />
        </mesh>

        {/* Rim Outer Lip */}
        <mesh rotation={[0, 0, Math.PI / 2]} position={[wheelIndex % 2 === 0 ? 0.11 : -0.11, 0, 0]}>
          <torusGeometry args={[radius * 0.78, 0.03, 16, 32]} />
          <meshStandardMaterial
            color={config.wheel.rimColor}
            metalness={0.92}
            roughness={0.18}
          />
        </mesh>

        {/* Wheel Barrel / Inlay */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[radius * 0.72, radius * 0.72, width * 0.9, 24]} />
          <meshStandardMaterial
            color={config.wheel.barrelColor}
            metalness={0.85}
            roughness={0.3}
          />
        </mesh>

        {/* Center Lock Nut */}
        <mesh rotation={[0, 0, Math.PI / 2]} position={[wheelIndex % 2 === 0 ? 0.14 : -0.14, 0, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.05, 6]} />
          <meshStandardMaterial color="#d4a359" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* VÉLOR Brand Emblem Badge on Hub */}
        <mesh rotation={[0, 0, Math.PI / 2]} position={[wheelIndex % 2 === 0 ? 0.166 : -0.166, 0, 0]}>
          <cylinderGeometry args={[0.032, 0.032, 0.01, 16]} />
          <meshStandardMaterial color="#000000" metalness={0.5} roughness={0.2} />
        </mesh>

        {/* Dynamic Spokes */}
        {config.wheel.style === 'Aero' ? (
          // AeroForged solid disc with aerodynamic cooling blades
          <group position={[wheelIndex % 2 === 0 ? 0.12 : -0.12, 0, 0]} rotation={[0, 0, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[radius * 0.72, radius * 0.72, 0.02, 32]} />
              <meshStandardMaterial color={config.wheel.rimColor} metalness={0.9} roughness={0.2} />
            </mesh>
            {Array.from({ length: 6 }).map((_, i) => (
              <mesh
                key={i}
                rotation={[0, 0, (i * Math.PI) / 3]}
                position={[0, 0, 0]}
              >
                <boxGeometry args={[0.02, radius * 1.3, 0.035]} />
                <meshStandardMaterial color="#d2d6dc" metalness={0.95} roughness={0.1} />
              </mesh>
            ))}
          </group>
        ) : config.wheel.style === 'Vortex' ? (
          // Vortex twisted helical directional spokes
          <group position={[wheelIndex % 2 === 0 ? 0.12 : -0.12, 0, 0]}>
            {Array.from({ length: 10 }).map((_, i) => (
              <mesh
                key={i}
                rotation={[0.15, 0, (i * Math.PI * 2) / 10]}
                position={[0, 0, 0]}
              >
                <boxGeometry args={[0.032, radius * 1.35, 0.025]} />
                <meshStandardMaterial color={config.wheel.rimColor} metalness={0.92} roughness={0.22} />
              </mesh>
            ))}
          </group>
        ) : config.wheel.style === 'Carbon' ? (
          // 5-Spoke lightweight Carbon Monoblock
          <group position={[wheelIndex % 2 === 0 ? 0.12 : -0.12, 0, 0]}>
            {Array.from({ length: 5 }).map((_, i) => (
              <mesh
                key={i}
                rotation={[0, 0, (i * Math.PI * 2) / 5]}
                position={[0, 0, 0]}
              >
                <boxGeometry args={[0.065, radius * 1.38, 0.03]} />
                <meshStandardMaterial color="#1a1c20" metalness={0.3} roughness={0.4} />
              </mesh>
            ))}
          </group>
        ) : (
          // GT-R Dual Split 5-Spoke Performance
          <group position={[wheelIndex % 2 === 0 ? 0.12 : -0.12, 0, 0]}>
            {Array.from({ length: 10 }).map((_, i) => (
              <mesh
                key={i}
                rotation={[0, 0, (i * Math.PI * 2) / 10 + (i % 2 === 0 ? 0.08 : -0.08)]}
                position={[0, 0, 0]}
              >
                <boxGeometry args={[0.025, radius * 1.36, 0.025]} />
                <meshStandardMaterial color={config.wheel.rimColor} metalness={0.95} roughness={0.15} />
              </mesh>
            ))}
          </group>
        )}

        {/* Brake Disc Rotor */}
        <mesh rotation={[0, 0, Math.PI / 2]} position={[wheelIndex % 2 === 0 ? 0.03 : -0.03, 0, 0]}>
          <cylinderGeometry args={[radius * 0.65, radius * 0.65, 0.02, 24]} />
          <primitive object={brakeRotorMaterial} attach="material" />
        </mesh>

        {/* Brake Caliper (Brembo style) */}
        <mesh position={[wheelIndex % 2 === 0 ? 0.03 : -0.03, radius * 0.42, radius * 0.28]} rotation={[0, 0, 0.4]}>
          <boxGeometry args={[0.08, 0.18, 0.09]} />
          <primitive object={caliperMaterial} attach="material" />
        </mesh>
      </group>
    );
  };

  return (
    <group position={[0, 0, 0]}>
      {/* ========================================================
          1. CHASSIS / MONOCOQUE LOWER BODY & MAIN BODY SHELL
         ======================================================== */}
      <group position={[0, 0.45, 0]}>
        {/* Main Central Fuselage / Cockpit Tub */}
        <mesh position={[0, 0.28, -0.05]} castShadow receiveShadow>
          <boxGeometry args={[1.72, 0.52, 4.35]} />
          <meshPhysicalMaterial
            color={config.paint.colorHex}
            roughness={config.paint.roughness}
            metalness={config.paint.metalness}
            clearcoat={config.paint.clearcoat}
            clearcoatRoughness={config.paint.clearcoatRoughness}
          />
        </mesh>

        {/* Low-Slung Front Nose & Hood Slope */}
        <mesh position={[0, 0.18, -1.82]} rotation={[0.22, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.62, 0.32, 1.45]} />
          <meshPhysicalMaterial
            color={config.paint.colorHex}
            roughness={config.paint.roughness}
            metalness={config.paint.metalness}
            clearcoat={config.paint.clearcoat}
            clearcoatRoughness={config.paint.clearcoatRoughness}
          />
        </mesh>

        {/* Front Nose Tip / Shark-Nose Point */}
        <mesh position={[0, 0.04, -2.42]} rotation={[0.15, 0, 0]} castShadow>
          <boxGeometry args={[1.35, 0.2, 0.6]} />
          <meshPhysicalMaterial
            color={config.paint.colorHex}
            roughness={config.paint.roughness}
            metalness={config.paint.metalness}
            clearcoat={config.paint.clearcoat}
            clearcoatRoughness={config.paint.clearcoatRoughness}
          />
        </mesh>

        {/* Front Bonnet Aerodynamic S-Duct / Heat Extractor Recess */}
        <mesh position={[0, 0.36, -1.65]} rotation={[0.25, 0, 0]}>
          <boxGeometry args={[0.55, 0.05, 0.7]} />
          <primitive object={carbonMaterial} attach="material" />
        </mesh>

        {/* Front Carbon Fiber Splitter & Vortex Generators */}
        <mesh position={[0, -0.15, -2.35]} castShadow>
          <boxGeometry args={[1.88, 0.045, 0.9]} />
          <primitive object={carbonMaterial} attach="material" />
        </mesh>
        {/* Splitter Side Winglets */}
        <mesh position={[0.92, -0.06, -2.25]}>
          <boxGeometry args={[0.04, 0.18, 0.35]} />
          <primitive object={carbonMaterial} attach="material" />
        </mesh>
        <mesh position={[-0.92, -0.06, -2.25]}>
          <boxGeometry args={[0.04, 0.18, 0.35]} />
          <primitive object={carbonMaterial} attach="material" />
        </mesh>

        {/* Front Wheel Arches (Fenders) - Muscular Flared */}
        <mesh position={[0.88, 0.18, -1.38]} castShadow>
          <boxGeometry args={[0.26, 0.44, 1.1]} />
          <meshPhysicalMaterial
            color={config.paint.colorHex}
            roughness={config.paint.roughness}
            metalness={config.paint.metalness}
            clearcoat={config.paint.clearcoat}
          />
        </mesh>
        <mesh position={[-0.88, 0.18, -1.38]} castShadow>
          <boxGeometry args={[0.26, 0.44, 1.1]} />
          <meshPhysicalMaterial
            color={config.paint.colorHex}
            roughness={config.paint.roughness}
            metalness={config.paint.metalness}
            clearcoat={config.paint.clearcoat}
          />
        </mesh>

        {/* Carbon Side Skirts & Aero Floor Blades */}
        <mesh position={[0.92, -0.14, 0.05]} castShadow>
          <boxGeometry args={[0.16, 0.06, 2.2]} />
          <primitive object={carbonMaterial} attach="material" />
        </mesh>
        <mesh position={[-0.92, -0.14, 0.05]} castShadow>
          <boxGeometry args={[0.16, 0.06, 2.2]} />
          <primitive object={carbonMaterial} attach="material" />
        </mesh>

        {/* Muscular Rear Haunches / Fenders (Widebody Hips) */}
        <mesh position={[0.92, 0.24, 1.35]} castShadow>
          <boxGeometry args={[0.34, 0.52, 1.4]} />
          <meshPhysicalMaterial
            color={config.paint.colorHex}
            roughness={config.paint.roughness}
            metalness={config.paint.metalness}
            clearcoat={config.paint.clearcoat}
          />
        </mesh>
        <mesh position={[-0.92, 0.24, 1.35]} castShadow>
          <boxGeometry args={[0.34, 0.52, 1.4]} />
          <meshPhysicalMaterial
            color={config.paint.colorHex}
            roughness={config.paint.roughness}
            metalness={config.paint.metalness}
            clearcoat={config.paint.clearcoat}
          />
        </mesh>

        {/* Side Radiator Air Intakes (Feeding the mid-mounted V12) */}
        <mesh position={[0.82, 0.18, 0.55]} rotation={[0, -0.22, 0]}>
          <boxGeometry args={[0.18, 0.38, 0.85]} />
          <primitive object={carbonMaterial} attach="material" />
        </mesh>
        <mesh position={[-0.82, 0.18, 0.55]} rotation={[0, 0.22, 0]}>
          <boxGeometry args={[0.18, 0.38, 0.85]} />
          <primitive object={carbonMaterial} attach="material" />
        </mesh>

        {/* Rear Deck Lid & Fastback Spine */}
        <mesh position={[0, 0.42, 1.45]} rotation={[-0.14, 0, 0]} castShadow>
          <boxGeometry args={[1.52, 0.28, 1.65]} />
          <meshPhysicalMaterial
            color={config.paint.colorHex}
            roughness={config.paint.roughness}
            metalness={config.paint.metalness}
            clearcoat={config.paint.clearcoat}
          />
        </mesh>

        {/* V12 Engine Glass Engine Cover (Exposing Titanium/Gold Intake Manifolds) */}
        <mesh position={[0, 0.52, 1.15]} rotation={[-0.16, 0, 0]}>
          <boxGeometry args={[0.88, 0.04, 1.2]} />
          <primitive object={glassMaterial} attach="material" />
        </mesh>
        {/* V12 Intake Plenums underneath glass */}
        <group position={[0, 0.44, 1.15]}>
          <mesh position={[-0.18, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.75, 12]} />
            <meshStandardMaterial color="#c78d20" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0.18, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.75, 12]} />
            <meshStandardMaterial color="#c78d20" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.03, 0]}>
            <boxGeometry args={[0.22, 0.04, 0.65]} />
            <primitive object={carbonMaterial} attach="material" />
          </mesh>
        </group>

        {/* Rear Carbon Diffuser with 4 Vertical Venturi Strakes */}
        <mesh position={[0, -0.12, 2.22]} rotation={[0.18, 0, 0]} castShadow>
          <boxGeometry args={[1.82, 0.16, 0.8]} />
          <primitive object={carbonMaterial} attach="material" />
        </mesh>
        {/* Diffuser vertical strakes */}
        {[-0.55, -0.18, 0.18, 0.55].map((xOffset, idx) => (
          <mesh key={idx} position={[xOffset, -0.16, 2.25]} rotation={[0.18, 0, 0]}>
            <boxGeometry args={[0.035, 0.22, 0.72]} />
            <primitive object={carbonMaterial} attach="material" />
          </mesh>
        ))}

        {/* Quad Titanium Inconel High-Exit Exhaust Tips */}
        <group position={[0, 0.22, 2.38]}>
          {[-0.24, -0.08, 0.08, 0.24].map((xOffset, idx) => (
            <mesh key={idx} position={[xOffset, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.055, 0.052, 0.16, 16]} />
              <primitive object={exhaustMaterial} attach="material" />
            </mesh>
          ))}
          {/* Exhaust carbon surround heat shield */}
          <mesh position={[0, 0, -0.05]}>
            <boxGeometry args={[0.74, 0.16, 0.12]} />
            <primitive object={carbonMaterial} attach="material" />
          </mesh>
        </group>

        {/* Monolithic Blade Full-Width LED Taillight Strip */}
        <mesh position={[0, 0.36, 2.32]}>
          <boxGeometry args={[1.74, 0.04, 0.04]} />
          <meshStandardMaterial
            color="#ff1133"
            emissive="#ff1133"
            emissiveIntensity={config.headlightsOn ? 3.5 : 0.8}
            roughness={0.1}
          />
        </mesh>

        {/* Amber Hazard/Turn Signal indicator bar */}
        {config.hazardsOn && (
          <mesh position={[0, 0.32, 2.32]}>
            <boxGeometry args={[1.7, 0.02, 0.04]} />
            <meshStandardMaterial
              color="#ffaa00"
              emissive="#ffaa00"
              emissiveIntensity={5.0}
            />
          </mesh>
        )}
      </group>

      {/* ========================================================
          2. COCKPIT CANOPY, GREENHOUSE & INTERIOR
         ======================================================== */}
      <group position={[0, 0.82, -0.15]}>
        {/* Curved Front Windshield Glass */}
        <mesh position={[0, 0.18, -0.65]} rotation={[0.62, 0, 0]}>
          <boxGeometry args={[1.38, 0.04, 1.15]} />
          <primitive object={glassMaterial} attach="material" />
        </mesh>

        {/* Roof Canopy (Lightweight Carbon or Electrochromic Glass) */}
        <mesh position={[0, 0.44, 0.05]}>
          <boxGeometry args={[1.18, 0.04, 1.15]} />
          {config.roofOption === 'electrochromic-glass' ? (
            <primitive object={glassMaterial} attach="material" />
          ) : (
            <primitive object={carbonMaterial} attach="material" />
          )}
        </mesh>

        {/* Cockpit Interior Base & Center Console */}
        <group position={[0, -0.22, 0.1]}>
          {/* Dashboard */}
          <mesh position={[0, 0.18, -0.45]}>
            <boxGeometry args={[1.32, 0.22, 0.48]} />
            <primitive object={interiorPrimaryMat} attach="material" />
          </mesh>

          {/* Digital Instrument Cluster Display */}
          <mesh position={[-0.32, 0.26, -0.48]} rotation={[0.2, 0, 0]}>
            <planeGeometry args={[0.28, 0.12]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>

          {/* Flat-bottom Racing Steering Wheel */}
          <group position={[-0.32, 0.18, -0.28]} rotation={[0.4, 0, 0]}>
            <mesh>
              <torusGeometry args={[0.13, 0.02, 8, 24]} />
              <primitive object={interiorPrimaryMat} attach="material" />
            </mesh>
            {/* Shift LED bar on top of steering rim */}
            <mesh position={[0, 0.13, 0]}>
              <boxGeometry args={[0.12, 0.015, 0.015]} />
              <meshBasicMaterial color="#ef4444" />
            </mesh>
          </group>

          {/* Center Console with Titanium Knurled Dials */}
          <mesh position={[0, 0.05, 0.05]}>
            <boxGeometry args={[0.24, 0.16, 0.85]} />
            <primitive object={interiorSecondaryMat} attach="material" />
          </mesh>

          {/* Left Carbon Bucket Sport Seat */}
          <group position={[-0.35, 0.02, 0.2]}>
            <mesh position={[0, 0.22, -0.05]} rotation={[-0.22, 0, 0]}>
              <boxGeometry args={[0.42, 0.58, 0.1]} />
              <primitive object={interiorPrimaryMat} attach="material" />
            </mesh>
            <mesh position={[0, 0, 0.18]}>
              <boxGeometry args={[0.42, 0.12, 0.42]} />
              <primitive object={interiorSecondaryMat} attach="material" />
            </mesh>
          </group>

          {/* Right Carbon Bucket Sport Seat */}
          <group position={[0.35, 0.02, 0.2]}>
            <mesh position={[0, 0.22, -0.05]} rotation={[-0.22, 0, 0]}>
              <boxGeometry args={[0.42, 0.58, 0.1]} />
              <primitive object={interiorPrimaryMat} attach="material" />
            </mesh>
            <mesh position={[0, 0, 0.18]}>
              <boxGeometry args={[0.42, 0.12, 0.42]} />
              <primitive object={interiorSecondaryMat} attach="material" />
            </mesh>
          </group>
        </group>
      </group>

      {/* ========================================================
          3. SCISSOR / DIHEDRAL DOORS (ANIMATED)
         ======================================================== */}
      {/* Left Door */}
      <group ref={leftDoorRef} position={[-0.84, 0.72, -0.3]}>
        <mesh position={[-0.04, -0.08, 0.35]} castShadow>
          <boxGeometry args={[0.12, 0.48, 1.15]} />
          <meshPhysicalMaterial
            color={config.paint.colorHex}
            roughness={config.paint.roughness}
            metalness={config.paint.metalness}
            clearcoat={config.paint.clearcoat}
          />
        </mesh>
        {/* Left Door Window Glass */}
        <mesh position={[-0.03, 0.24, 0.35]}>
          <boxGeometry args={[0.04, 0.36, 1.05]} />
          <primitive object={glassMaterial} attach="material" />
        </mesh>
        {/* Left Aerodynamic Side Mirror */}
        <group position={[-0.14, 0.12, -0.15]}>
          <mesh>
            <boxGeometry args={[0.18, 0.08, 0.14]} />
            <primitive object={carbonMaterial} attach="material" />
          </mesh>
        </group>
      </group>

      {/* Right Door */}
      <group ref={rightDoorRef} position={[0.84, 0.72, -0.3]}>
        <mesh position={[0.04, -0.08, 0.35]} castShadow>
          <boxGeometry args={[0.12, 0.48, 1.15]} />
          <meshPhysicalMaterial
            color={config.paint.colorHex}
            roughness={config.paint.roughness}
            metalness={config.paint.metalness}
            clearcoat={config.paint.clearcoat}
          />
        </mesh>
        {/* Right Door Window Glass */}
        <mesh position={[0.03, 0.24, 0.35]}>
          <boxGeometry args={[0.04, 0.36, 1.05]} />
          <primitive object={glassMaterial} attach="material" />
        </mesh>
        {/* Right Aerodynamic Side Mirror */}
        <group position={[0.14, 0.12, -0.15]}>
          <mesh>
            <boxGeometry args={[0.18, 0.08, 0.14]} />
            <primitive object={carbonMaterial} attach="material" />
          </mesh>
        </group>
      </group>

      {/* ========================================================
          4. HEADLIGHTS & LIGHTING BEAMS
         ======================================================== */}
      {/* Front Left Crystal Matrix Headlight Blade */}
      <group position={[-0.64, 0.62, -2.15]} rotation={[0.2, -0.22, 0]}>
        <mesh>
          <boxGeometry args={[0.34, 0.045, 0.18]} />
          <meshStandardMaterial
            color={config.headlightsOn ? '#f8fafc' : '#475569'}
            emissive={config.headlightsOn ? '#e0f2fe' : '#000000'}
            emissiveIntensity={config.headlightsOn ? 4.5 : 0}
            roughness={0.1}
          />
        </mesh>
      </group>

      {/* Front Right Crystal Matrix Headlight Blade */}
      <group position={[0.64, 0.62, -2.15]} rotation={[0.2, 0.22, 0]}>
        <mesh>
          <boxGeometry args={[0.34, 0.045, 0.18]} />
          <meshStandardMaterial
            color={config.headlightsOn ? '#f8fafc' : '#475569'}
            emissive={config.headlightsOn ? '#e0f2fe' : '#000000'}
            emissiveIntensity={config.headlightsOn ? 4.5 : 0}
            roughness={0.1}
          />
        </mesh>
      </group>

      {/* Forward Light Projection Spotlights when Headlights are Active */}
      {config.headlightsOn && (
        <>
          <spotLight
            position={[-0.65, 0.65, -2.2]}
            target-position={[-0.65, 0, -12]}
            angle={0.65}
            penumbra={0.4}
            intensity={18}
            color="#e0f2fe"
            distance={24}
            castShadow
          />
          <spotLight
            position={[0.65, 0.65, -2.2]}
            target-position={[0.65, 0, -12]}
            angle={0.65}
            penumbra={0.4}
            intensity={18}
            color="#e0f2fe"
            distance={24}
            castShadow
          />
          {/* Subtle volumetric cone highlight */}
          <mesh position={[-0.65, 0.5, -4.5]} rotation={[-Math.PI / 2.2, 0, 0]}>
            <coneGeometry args={[0.8, 5, 16]} />
            <meshBasicMaterial
              color="#38bdf8"
              transparent
              opacity={0.06}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          <mesh position={[0.65, 0.5, -4.5]} rotation={[-Math.PI / 2.2, 0, 0]}>
            <coneGeometry args={[0.8, 5, 16]} />
            <meshBasicMaterial
              color="#38bdf8"
              transparent
              opacity={0.06}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </>
      )}

      {/* ========================================================
          5. ACTIVE REAR AEROFOIL WING (ANIMATED)
         ======================================================== */}
      <group ref={rearWingRef} position={[0, 0.72, 2.05]}>
        {/* Carbon Wing Main Blade */}
        <mesh position={[0, 0.22, 0]} castShadow>
          <boxGeometry args={[1.88, 0.04, 0.38]} />
          <primitive object={carbonMaterial} attach="material" />
        </mesh>
        {/* Endplates */}
        <mesh position={[-0.94, 0.24, 0]}>
          <boxGeometry args={[0.03, 0.16, 0.42]} />
          <primitive object={carbonMaterial} attach="material" />
        </mesh>
        <mesh position={[0.94, 0.24, 0]}>
          <boxGeometry args={[0.03, 0.16, 0.42]} />
          <primitive object={carbonMaterial} attach="material" />
        </mesh>

        {/* Dual Swan-Neck Carbon Upright Pylons */}
        <mesh position={[-0.48, 0.08, -0.05]} rotation={[-0.2, 0, 0]}>
          <boxGeometry args={[0.04, 0.32, 0.08]} />
          <primitive object={carbonMaterial} attach="material" />
        </mesh>
        <mesh position={[0.48, 0.08, -0.05]} rotation={[-0.2, 0, 0]}>
          <boxGeometry args={[0.04, 0.32, 0.08]} />
          <primitive object={carbonMaterial} attach="material" />
        </mesh>
      </group>

      {/* ========================================================
          6. FOUR WHEELS & BRAKE ASSEMBLIES
         ======================================================== */}
      {/* Front-Left Wheel */}
      <group position={[-0.88, 0.36, -1.42]}>
        {renderWheelMesh(0)}
      </group>

      {/* Front-Right Wheel */}
      <group position={[0.88, 0.36, -1.42]}>
        {renderWheelMesh(1)}
      </group>

      {/* Rear-Left Wheel */}
      <group position={[-0.92, 0.39, 1.42]}>
        {renderWheelMesh(2)}
      </group>

      {/* Rear-Right Wheel */}
      <group position={[0.92, 0.39, 1.42]}>
        {renderWheelMesh(3)}
      </group>
    </group>
  );
};
