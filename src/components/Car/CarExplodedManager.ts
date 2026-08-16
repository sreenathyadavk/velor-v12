import * as THREE from 'three';

export type ExplodedComponentType =
  // Exterior Car.glb components
  | 'body'
  | 'glass'
  | 'interior'
  | 'steeringWheel'
  | 'wheelFL'
  | 'wheelFR'
  | 'wheelRL'
  | 'wheelRR'
  | 'caliperFL'
  | 'caliperFR'
  | 'caliperRL'
  | 'caliperRR'
  // Mechanical.glb components
  | 'chassis'
  | 'engine'
  | 'transmission'
  | 'exhaust'
  | 'suspensionFL'
  | 'suspensionFR'
  | 'suspensionRL'
  | 'suspensionRR'
  | 'suspensionGeneral';

export interface SemanticMeshNode {
  object: THREE.Object3D;
  type: ExplodedComponentType;
  origPos: THREE.Vector3;
  origRot: THREE.Euler;
  origScale: THREE.Vector3;
}

/**
 * Classifies nodes from Exterior Car.glb into semantic components
 */
export function classifyExteriorHierarchy(root: THREE.Object3D): SemanticMeshNode[] {
  const nodes: SemanticMeshNode[] = [];

  root.traverse((child) => {
    const name = (child.name || '').toLowerCase();
    let type: ExplodedComponentType | null = null;

    if (name === 'wheel_fl') {
      type = 'wheelFL';
    } else if (name === 'wheel_fr') {
      type = 'wheelFR';
    } else if (name === 'wheel_rl') {
      type = 'wheelRL';
    } else if (name === 'wheel_rr') {
      type = 'wheelRR';
    } else if (name === 'steering_wheel') {
      type = 'steeringWheel';
    } else if ((child as THREE.Mesh).isMesh) {
      const mesh = child as THREE.Mesh;
      const parentName = (mesh.parent?.name || '').toLowerCase();

      if (parentName.startsWith('wheel_')) {
        // Individual brake caliper inside wheel corner
        if (name === 'brake') {
          if (parentName === 'wheel_fl') type = 'caliperFL';
          else if (parentName === 'wheel_fr') type = 'caliperFR';
          else if (parentName === 'wheel_rl') type = 'caliperRL';
          else if (parentName === 'wheel_rr') type = 'caliperRR';
        }
        // Other wheel sub-meshes follow parent wheel transform
      } else if (parentName === 'steering_wheel') {
        // Follows steering_wheel parent
      } else if (name === 'glass' || name.includes('window') || name.includes('windshield')) {
        type = 'glass';
      } else if (
        name === 'leather' ||
        name === 'interior_light' ||
        name === 'interior_dark' ||
        name === 'carpet' ||
        name === 'trim'
      ) {
        type = 'interior';
      } else if (
        name === 'body' ||
        name === 'plastic_gray' ||
        name === 'metal' ||
        name === 'lights' ||
        name === 'lights_red' ||
        name === 'leds' ||
        name === 'grills' ||
        name === 'chrome' ||
        name === 'carbon_fibre_trim' ||
        name === 'carbon fibre' ||
        name === 'brakes' || // Center rear brake light bar
        name === 'wipers' ||
        name === 'yellow_trim' ||
        name === 'blue'
      ) {
        type = 'body';
      }
    }

    if (type) {
      nodes.push({
        object: child,
        type,
        origPos: child.position.clone(),
        origRot: child.rotation.clone(),
        origScale: child.scale.clone(),
      });
    }
  });

  return nodes;
}

/**
 * Classifies nodes from Mechanical.glb into semantic components
 */
export function classifyMechanicalHierarchy(root: THREE.Object3D): SemanticMeshNode[] {
  const nodes: SemanticMeshNode[] = [];

  root.traverse((child) => {
    const name = child.name || '';
    let type: ExplodedComponentType | null = null;

    if (name === 'CHASSIS_GROUP') {
      type = 'chassis';
    } else if (name === 'ENGINE_GROUP') {
      type = 'engine';
    } else if (name === 'TRANSMISSION_GROUP') {
      type = 'transmission';
    } else if (name === 'EXHAUST_GROUP') {
      type = 'exhaust';
    } else if (name === 'suspension_fl') {
      type = 'suspensionFL';
    } else if (name === 'suspension_fr') {
      type = 'suspensionFR';
    } else if (name === 'suspension_rl') {
      type = 'suspensionRL';
    } else if (name === 'suspension_rr') {
      type = 'suspensionRR';
    } else if (name === 'SUSPENSION_GROUP') {
      type = 'suspensionGeneral';
    }

    if (type) {
      nodes.push({
        object: child,
        type,
        origPos: child.position.clone(),
        origRot: child.rotation.clone(),
        origScale: child.scale.clone(),
      });
    }
  });

  return nodes;
}

/**
 * Calculates continuous exploded transform offsets for each semantic subsystem
 * smoothly driven by scroll progress (0.0 = fully assembled, 1.0 = fully exploded)
 */
export function getExplodedDelta(
  type: ExplodedComponentType,
  progress: number
): { pos: [number, number, number]; rot?: [number, number, number]; opacity?: number } {
  const p = Math.max(0, Math.min(1, progress));

  // Progressive staggered timeline curves
  // S1 (0.12 - 0.28): Body begins upward separation
  const s1 = Math.max(0, Math.min(1, (p - 0.12) / 0.16));
  // S2 (0.24 - 0.40): Glass and roof lift higher, revealing cabin
  const s2 = Math.max(0, Math.min(1, (p - 0.24) / 0.16));
  // S3 (0.38 - 0.54): Interior cabin elevates, revealing chassis beneath
  const s3 = Math.max(0, Math.min(1, (p - 0.38) / 0.16));
  // S4 (0.50 - 0.66): Chassis anchors; wheels & brake calipers extend laterally
  const s4 = Math.max(0, Math.min(1, (p - 0.50) / 0.16));
  // S5 (0.62 - 0.78): Powertrain V12 engine elevates from mid-rear bay
  const s5 = Math.max(0, Math.min(1, (p - 0.62) / 0.16));
  // S6 (0.74 - 0.90): Transmission, exhaust & suspension expand
  const s6 = Math.max(0, Math.min(1, (p - 0.74) / 0.16));
  // S7 (0.86 - 1.00): Full exploded equilibrium
  const s7 = Math.max(0, Math.min(1, (p - 0.86) / 0.14));

  switch (type) {
    // ----------------------------------------------------
    // EXTERIOR CAR.GLB
    // ----------------------------------------------------
    case 'body':
      return {
        pos: [
          0,
          0.35 * s1 + 0.40 * s2 + 0.25 * s7, // Total +1.00m Y
          -0.05 * s1 - 0.05 * s7,
        ],
      };

    case 'glass':
      return {
        pos: [
          0,
          0.45 * s1 + 0.55 * s2 + 0.30 * s7, // Total +1.30m Y
          0.04 * s2,
        ],
      };

    case 'interior':
    case 'steeringWheel':
      return {
        pos: [
          0,
          0.10 * s2 + 0.32 * s3 + 0.12 * s7, // Total +0.54m Y
          0,
        ],
      };

    case 'wheelFL':
      return {
        pos: [
          -(0.20 * s4 + 0.35 * s6 + 0.15 * s7), // -0.70m X (Left)
          0,
          0.02 * s6,
        ],
      };

    case 'wheelFR':
      return {
        pos: [
          0.20 * s4 + 0.35 * s6 + 0.15 * s7, // +0.70m X (Right)
          0,
          0.02 * s6,
        ],
      };

    case 'wheelRL':
      return {
        pos: [
          -(0.20 * s4 + 0.35 * s6 + 0.15 * s7), // -0.70m X (Left)
          0,
          -0.02 * s6,
        ],
      };

    case 'wheelRR':
      return {
        pos: [
          0.20 * s4 + 0.35 * s6 + 0.15 * s7, // +0.70m X (Right)
          0,
          -0.02 * s6,
        ],
      };

    case 'caliperFL':
    case 'caliperRL':
      return {
        pos: [
          -(0.12 * s4 + 0.20 * s6 + 0.10 * s7), // -0.42m X
          0,
          0,
        ],
      };

    case 'caliperFR':
    case 'caliperRR':
      return {
        pos: [
          0.12 * s4 + 0.20 * s6 + 0.10 * s7, // +0.42m X
          0,
          0,
        ],
      };

    // ----------------------------------------------------
    // MECHANICAL.GLB
    // ----------------------------------------------------
    case 'chassis':
      return {
        pos: [
          0,
          -(0.14 * s3 + 0.14 * s4 + 0.08 * s7), // -0.36m Y (foundation base)
          0,
        ],
      };

    case 'engine':
      return {
        pos: [
          0,
          0.30 * s5 + 0.35 * s6 + 0.10 * s7, // +0.75m Y (elevated mid-engine)
          -(0.12 * s5 + 0.08 * s7),          // -0.20m Z (forward reveal)
        ],
      };

    case 'transmission':
      return {
        pos: [
          0,
          0.15 * s5 + 0.20 * s6, // +0.35m Y
          0.22 * s6 + 0.15 * s7, // +0.37m Z (reward separation)
        ],
      };

    case 'exhaust':
      return {
        pos: [
          0,
          0.22 * s5 + 0.25 * s6, // +0.47m Y
          0.18 * s6 + 0.12 * s7, // +0.30m Z
        ],
      };

    case 'suspensionFL':
      return {
        pos: [
          -(0.10 * s4 + 0.12 * s6), // -0.22m X
          -(0.04 * s4 + 0.04 * s7),
          0,
        ],
      };

    case 'suspensionFR':
      return {
        pos: [
          0.10 * s4 + 0.12 * s6, // +0.22m X
          -(0.04 * s4 + 0.04 * s7),
          0,
        ],
      };

    case 'suspensionRL':
      return {
        pos: [
          -(0.10 * s4 + 0.12 * s6), // -0.22m X
          -(0.04 * s4 + 0.04 * s7),
          0,
        ],
      };

    case 'suspensionRR':
      return {
        pos: [
          0.10 * s4 + 0.12 * s6, // +0.22m X
          -(0.04 * s4 + 0.04 * s7),
          0,
        ],
      };

    case 'suspensionGeneral':
    default:
      return {
        pos: [
          0,
          -(0.06 * s4 + 0.06 * s7),
          0,
        ],
      };
  }
}

/**
 * Applies smooth exploded displacements to classified nodes
 */
export function applyExplodedTransform(
  nodes: SemanticMeshNode[],
  progress: number
) {
  const p = Math.max(0, Math.min(1, progress));

  nodes.forEach((node) => {
    const delta = getExplodedDelta(node.type, p);

    // Apply linear translation relative to original model space
    node.object.position.x = node.origPos.x + delta.pos[0];
    node.object.position.y = node.origPos.y + delta.pos[1];
    node.object.position.z = node.origPos.z + delta.pos[2];

    // Apply rotation if defined
    if (delta.rot) {
      node.object.rotation.x = node.origRot.x + delta.rot[0];
      node.object.rotation.y = node.origRot.y + delta.rot[1];
      node.object.rotation.z = node.origRot.z + delta.rot[2];
    }
  });
}
