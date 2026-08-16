export type LightingTheme = 'studio-dark' | 'golden-sunset' | 'tokyo-midnight' | 'alpine-day';

export type CameraPreset = 'hero' | 'front-three-quarter' | 'profile' | 'rear-diffuser' | 'cockpit' | 'aerodynamics' | 'top-down';

export interface PaintOption {
  id: string;
  name: string;
  category: 'Solid' | 'Metallic' | 'Pearl' | 'Matte' | 'Satin';
  toneGroup: 'LIGHT' | 'NEUTRAL' | 'DARK' | 'COLOR';
  colorHex: string;
  secondaryHex?: string;
  roughness: number;
  metalness: number;
  clearcoat: number;
  clearcoatRoughness: number;
  price: number;
  description: string;
  tagline: string;
  recommendedCaliperId?: string;
}

export interface WheelOption {
  id: string;
  code: string;
  name: string;
  style: 'Aero' | 'Vortex' | 'Carbon' | 'Performance';
  finish: string;
  rimColor: string;
  barrelColor: string;
  spokeCount: number;
  weightSavingsKg: number;
  price: number;
  description: string;
}

export interface CaliperOption {
  id: string;
  name: string;
  colorHex: string;
  accentHex?: string;
  tagline?: string;
  price: number;
}

export interface InteriorOption {
  id: string;
  name: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  material: string;
  stitching: string;
  price: number;
  description: string;
}

export interface CarbonPackage {
  id: string;
  name: string;
  finish: 'Gloss Forged Carbon' | 'Matte Twill Weave' | 'Body Color';
  price: number;
  description: string;
}

export interface CarConfigState {
  paint: PaintOption;
  wheel: WheelOption;
  caliper: CaliperOption;
  interior: InteriorOption;
  carbonPkg: CarbonPackage;
  windowTint: 'light-smoke' | 'privacy-dark' | 'crystal-clear';
  roofOption: 'carbon-lightweight' | 'electrochromic-glass';
  headlightsOn: boolean;
  doorsOpen: boolean;
  wingDeployed: boolean;
  hazardsOn: boolean;
  lightingTheme: LightingTheme;
  cameraPreset: CameraPreset;
  aeroFlowActive: boolean;
}

export interface CarSpecification {
  engine: string;
  displacement: string;
  powertrain: string;
  horsepower: number;
  torque: number;
  redlineRpm: number;
  zeroToHundred: number;
  topSpeedKmh: number;
  weightKg: number;
  powerToWeight: string;
  transmission: string;
  dragCoefficient: number;
  downforceAt250Kmh: number;
  basePrice: number;
}
