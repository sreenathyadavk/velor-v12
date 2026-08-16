import React, { useMemo, useEffect, useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CarConfigState } from '../../types/car';
import {
  createBodyMaterial,
  createGlassMaterial,
  createCarbonMaterial,
  createCaliperMaterial,
  createBrakeDiscMaterial,
  createWheelMaterial,
  createTireMaterial,
  createInteriorPrimaryLeather,
  createInteriorAccentLeather,
  createInteriorAlcantara,
  createInteriorCarpet,
  createInteriorBilletMetal,
  createPolishedChrome,
  createTechnicalMattePlastic,
  createInteriorCarbon,
} from './CarMaterials';
import {
  classifyExteriorHierarchy,
  applyExplodedTransform,
  SemanticMeshNode,
} from './CarExplodedManager';

interface ExteriorVehicleProps {
  config: CarConfigState;
  explodedProgress: number;
}

export const ExteriorVehicle: React.FC<ExteriorVehicleProps> = ({
  config,
  explodedProgress,
}) => {
  const { scene } = useGLTF('/models/car.glb');
  const clonedScene = useMemo(() => scene.clone(true), [scene]);
  const semanticNodesRef = useRef<SemanticMeshNode[]>([]);
  const currentProgressRef = useRef(0);

  // Classify exterior hierarchy for exploded view
  useEffect(() => {
    semanticNodesRef.current = classifyExteriorHierarchy(clonedScene);
  }, [clonedScene]);

  // Apply configurator materials across exterior and interior mesh hierarchy
  useEffect(() => {
    const bodyMat = createBodyMaterial(config.paint);
    const glassMat = createGlassMaterial(config.windowTint);
    const carbonMat = createCarbonMaterial(config.carbonPkg, config.paint.colorHex);
    const caliperMat = createCaliperMaterial(config.caliper.colorHex);
    const brakeDiscMat = createBrakeDiscMaterial();
    const wheelMat = createWheelMaterial(config.wheel.rimColor);
    const tireMat = createTireMaterial();

    // Interior materials strictly driven by selected interior configuration
    const primaryLeatherMat = createInteriorPrimaryLeather(config.interior.primaryColor);
    const accentLeatherMat = createInteriorAccentLeather(config.interior.accentColor);
    const alcantaraMat = createInteriorAlcantara('#141619');
    const carpetMat = createInteriorCarpet();
    const billetMetalMat = createInteriorBilletMetal();
    const polishedChromeMat = createPolishedChrome();
    const mattePlasticMat = createTechnicalMattePlastic();
    const interiorCarbonMat = createInteriorCarbon();

    // Lighting lens materials
    const headlampLensMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffffff'),
      transmission: 0.92,
      roughness: 0.05,
      ior: 1.5,
      thickness: 0.5,
      transparent: true,
      opacity: 0.85,
    });
    const taillampLensMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#8b0a12'),
      emissive: new THREE.Color('#420508'),
      transmission: 0.65,
      roughness: 0.12,
      transparent: true,
      opacity: 0.90,
    });
    const grillMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#101114'),
      metalness: 0.85,
      roughness: 0.40,
    });

    clonedScene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        const name = (mesh.name || '').toLowerCase();
        const matName = mesh.material
          ? Array.isArray(mesh.material)
            ? mesh.material.map((m) => m.name.toLowerCase()).join(' ')
            : mesh.material.name.toLowerCase()
          : '';

        const parentName = (mesh.parent?.name || '').toLowerCase();
        const isWheelAssembly = parentName.startsWith('wheel_');

        // Glass surfaces
        if (
          name === 'glass' ||
          name.includes('windshield') ||
          name.includes('window') ||
          matName.includes('glass') ||
          matName.includes('window')
        ) {
          mesh.material = glassMat;
        }
        // Brake calipers
        else if (
          (name === 'brake' && isWheelAssembly) ||
          name.includes('caliper') ||
          matName.includes('caliper')
        ) {
          mesh.material = caliperMat;
        }
        // Brake discs & rotors
        else if (name.includes('disc') || name.includes('rotor')) {
          mesh.material = brakeDiscMat;
        }
        // Wheels and rims
        else if (
          (name.includes('rim') || matName.includes('rim')) &&
          !name.includes('tire') &&
          !name.includes('tyre')
        ) {
          mesh.material = wheelMat;
        }
        // Tires
        else if (name.includes('tire') || name.includes('tyre')) {
          mesh.material = tireMat;
        }
        // Wheel lugs / center nuts
        else if (name === 'nuts' || name === 'centre') {
          mesh.material = isWheelAssembly ? polishedChromeMat : billetMetalMat;
        }
        // Carbon fiber aerodynamic packages
        else if (
          name === 'carbon fibre' ||
          name === 'carbon_fibre_trim' ||
          name.includes('diffuser') ||
          name.includes('splitter') ||
          name.includes('spoiler') ||
          name.includes('wing') ||
          matName.includes('carbon')
        ) {
          mesh.material = carbonMat;
        }
        // Interior Seats / Primary Leather
        else if (name === 'leather' || name === 'steering_leather') {
          mesh.material = primaryLeatherMat;
        }
        // Interior Secondary Bolsters & Accents
        else if (name === 'interior_light' || name === 'trim') {
          mesh.material = accentLeatherMat;
        }
        // Interior Dashboard Cowl & Alcantara Console
        else if (name === 'interior_dark' || name === 'steering_centre') {
          mesh.material = alcantaraMat;
        }
        // Interior Carpet (Never pure white!)
        else if (name === 'carpet') {
          mesh.material = carpetMat;
        }
        // Interior Metal Accents & Paddle Shifters
        else if (name === 'metal' || name === 'steering_metal') {
          mesh.material = billetMetalMat;
        }
        // Chrome brightwork
        else if (name === 'chrome') {
          mesh.material = polishedChromeMat;
        }
        // Steering wheel carbon inserts
        else if (name === 'steering_carbon') {
          mesh.material = interiorCarbonMat;
        }
        // Console matte plastic trim
        else if (name === 'plastic_gray' || name === 'wipers') {
          mesh.material = mattePlasticMat;
        }
        // Front Headlamps & LEDs
        else if (name === 'lights' || name === 'leds') {
          mesh.material = headlampLensMat;
        }
        // Rear Taillights
        else if (name === 'lights_red' || name === 'brakes') {
          mesh.material = taillampLensMat;
        }
        // Intake & radiator grills
        else if (name === 'grills') {
          mesh.material = grillMat;
        }
        // Exterior Painted Body
        else if (
          name === 'body' ||
          name === 'paint' ||
          matName === 'body' ||
          matName === 'paint'
        ) {
          mesh.material = bodyMat;
        }
      }
    });
  }, [
    clonedScene,
    config.paint,
    config.wheel,
    config.caliper,
    config.carbonPkg,
    config.windowTint,
    config.interior,
  ]);

  // Frame update for smooth interpolation
  useFrame((_, delta) => {
    currentProgressRef.current = THREE.MathUtils.lerp(
      currentProgressRef.current,
      explodedProgress,
      delta * 6.0
    );

    if (semanticNodesRef.current.length > 0) {
      applyExplodedTransform(semanticNodesRef.current, currentProgressRef.current);
    }
  });

  return <primitive object={clonedScene} />;
};

useGLTF.preload('/models/car.glb');
