import * as THREE from 'three';
import { PaintOption, CarbonPackage } from '../../types/car';

/**
 * High-fidelity PBR material for automotive body paint with clearcoat and metallic depth
 */
export function createBodyMaterial(paint: PaintOption): THREE.MeshPhysicalMaterial {
  const isSatin = paint.category === 'Satin' || paint.category === 'Matte' || paint.roughness >= 0.28;
  return new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(paint.colorHex),
    metalness: paint.metalness,
    roughness: paint.roughness,
    clearcoat: paint.clearcoat,
    clearcoatRoughness: paint.clearcoatRoughness,
    reflectivity: isSatin ? 0.70 : 0.98,
    ior: 1.55,
    envMapIntensity: isSatin ? 1.4 : 2.2,
  });
}

/**
 * Realistic tinted automotive curved glass with realistic transmission and specular highlights
 */
export function createGlassMaterial(tint: 'privacy-dark' | 'light-smoke' | 'crystal-clear'): THREE.MeshPhysicalMaterial {
  const opacity = tint === 'privacy-dark' ? 0.94 : tint === 'light-smoke' ? 0.70 : 0.35;
  const roughness = 0.05;
  return new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#0c0f17'),
    metalness: 0.15,
    roughness,
    transmission: 0.85,
    thickness: 0.8,
    transparent: true,
    opacity,
    reflectivity: 0.98,
    ior: 1.52,
    envMapIntensity: 1.4,
  });
}

/**
 * Autoclaved pre-preg carbon fiber weave finish with satin/gloss clearcoat
 */
export function createCarbonMaterial(carbonPkg: CarbonPackage, bodyColorHex: string): THREE.Material {
  if (carbonPkg.finish === 'Body Color') {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(bodyColorHex),
      metalness: 0.85,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.3,
    });
  }

  const isMatte = carbonPkg.finish === 'Matte Twill Weave';
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color(isMatte ? '#15171b' : '#0e1013'),
    roughness: isMatte ? 0.55 : 0.24,
    metalness: 0.40,
    envMapIntensity: isMatte ? 0.9 : 1.6,
  });
}

/**
 * High-performance Brembo-style forged monobloc caliper material with high-gloss heat-resistant lacquer
 */
export function createCaliperMaterial(colorHex: string): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(colorHex),
    metalness: 0.55,
    roughness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    reflectivity: 0.95,
    envMapIntensity: 1.8,
  });
}

/**
 * 420mm Carbon-Ceramic brake disc rotor material with directional graphite sheen
 */
export function createBrakeDiscMaterial(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color('#25282e'),
    metalness: 0.85,
    roughness: 0.30,
    envMapIntensity: 1.4,
  });
}

/**
 * Lightweight forged alloy / carbon-hybrid wheel rim material
 */
export function createWheelMaterial(rimColorHex: string, metalness = 0.92, roughness = 0.20): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color(rimColorHex),
    metalness,
    roughness,
    envMapIntensity: 1.6,
  });
}

/**
 * Real vulcanized compound tire rubber with realistic light absorption
 */
export function createTireMaterial(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color('#121315'),
    roughness: 0.88,
    metalness: 0.04,
    envMapIntensity: 0.4,
  });
}

/**
 * Top-grain semi-aniline automotive interior leather
 */
export function createInteriorPrimaryLeather(primaryColorHex: string): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color(primaryColorHex),
    roughness: 0.70,
    metalness: 0.08,
    envMapIntensity: 0.6,
  });
}

/**
 * Secondary interior bolster hide and accent piping
 */
export function createInteriorAccentLeather(accentColorHex: string): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color(accentColorHex),
    roughness: 0.72,
    metalness: 0.08,
    envMapIntensity: 0.6,
  });
}

/**
 * Dark automotive Alcantara micro-suede for upper dashboard cowl
 */
export function createInteriorAlcantara(darkColorHex = '#16181b'): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color(darkColorHex),
    roughness: 0.90,
    metalness: 0.02,
    envMapIntensity: 0.3,
  });
}

/**
 * Deep charcoal automotive carpeting (eliminates white floor)
 */
export function createInteriorCarpet(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color('#0f1013'),
    roughness: 0.96,
    metalness: 0.0,
    envMapIntensity: 0.2,
  });
}

/**
 * Billet aluminium interior switches, dials, and paddle shifters
 */
export function createInteriorBilletMetal(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color('#9aa0ab'),
    metalness: 0.94,
    roughness: 0.22,
    envMapIntensity: 1.5,
  });
}

/**
 * Polished chrome badges and brightwork
 */
export function createPolishedChrome(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color('#d4d9e2'),
    metalness: 0.98,
    roughness: 0.08,
    envMapIntensity: 2.0,
  });
}

/**
 * Matte black technical plastic for console bezels
 */
export function createTechnicalMattePlastic(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color('#1c1e22'),
    roughness: 0.65,
    metalness: 0.10,
    envMapIntensity: 0.5,
  });
}

/**
 * Interior structural matte carbon fiber trim
 */
export function createInteriorCarbon(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color('#121417'),
    roughness: 0.32,
    metalness: 0.35,
    envMapIntensity: 1.1,
  });
}

