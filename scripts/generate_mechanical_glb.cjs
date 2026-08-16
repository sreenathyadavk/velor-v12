const fs = require('fs');
const path = require('path');
const THREE = require('three');

// Polyfill FileReader for Node.js environment
global.FileReader = class FileReader {
  constructor() {
    this.onload = null;
    this.onloadend = null;
    this.result = null;
  }
  async readAsArrayBuffer(blob) {
    const arrayBuffer = await blob.arrayBuffer();
    this.result = arrayBuffer;
    if (typeof this.onloadend === 'function') this.onloadend();
    if (typeof this.onload === 'function') this.onload({ target: this });
  }
};

const { GLTFExporter } = require('three/examples/jsm/exporters/GLTFExporter.js');

// Create root scene
const scene = new THREE.Scene();
scene.name = 'MechanicalRoot';

// Materials definitions - authentic automotive engineering finishes
const carbonMat = new THREE.MeshStandardMaterial({
  name: 'Carbon_Fiber_Chassis',
  color: 0x181a1d,
  roughness: 0.35,
  metalness: 0.15,
});

const brushedAluMat = new THREE.MeshStandardMaterial({
  name: 'Brushed_Aluminum',
  color: 0xd8dadf,
  roughness: 0.28,
  metalness: 0.88,
});

const darkSteelMat = new THREE.MeshStandardMaterial({
  name: 'Dark_Machined_Steel',
  color: 0x22252a,
  roughness: 0.45,
  metalness: 0.85,
});

const redCrinkleMat = new THREE.MeshStandardMaterial({
  name: 'Crinkle_Red_Engine_Head',
  color: 0x9b111e,
  roughness: 0.65,
  metalness: 0.25,
});

const goldInconelMat = new THREE.MeshStandardMaterial({
  name: 'Gold_Inconel_Exhaust',
  color: 0xb8860b,
  roughness: 0.32,
  metalness: 0.82,
});

const springYellowMat = new THREE.MeshStandardMaterial({
  name: 'Suspension_Spring_Yellow',
  color: 0xf5b700,
  roughness: 0.3,
  metalness: 0.1,
});

const copperDetailMat = new THREE.MeshStandardMaterial({
  name: 'Copper_Ignition_Rail',
  color: 0xb87333,
  roughness: 0.35,
  metalness: 0.75,
});

// Helper functions for geometry creation
function createCylinder(rTop, rBot, height, segments, mat, name, pos, rot) {
  const geom = new THREE.CylinderGeometry(rTop, rBot, height, segments);
  const mesh = new THREE.Mesh(geom, mat);
  mesh.name = name;
  if (pos) mesh.position.set(...pos);
  if (rot) mesh.rotation.set(...rot);
  return mesh;
}

function createBox(w, h, d, mat, name, pos, rot) {
  const geom = new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geom, mat);
  mesh.name = name;
  if (pos) mesh.position.set(...pos);
  if (rot) mesh.rotation.set(...rot);
  return mesh;
}

function createTorus(r, tube, radSeg, tubSeg, arc, mat, name, pos, rot) {
  const geom = new THREE.TorusGeometry(r, tube, radSeg, tubSeg, arc || Math.PI * 2);
  const mesh = new THREE.Mesh(geom, mat);
  mesh.name = name;
  if (pos) mesh.position.set(...pos);
  if (rot) mesh.rotation.set(...rot);
  return mesh;
}

// ----------------------------------------------------
// 1. ENGINE / POWERTRAIN ASSEMBLY (Mid-rear bay, z: 0.40 to 1.35, y: 0.25 to 0.75)
// ----------------------------------------------------
const engineGroup = new THREE.Group();
engineGroup.name = 'ENGINE_GROUP';
engineGroup.position.set(0, 0, 0);

// Engine V12 Main Crankcase & Sump Block
const engineBlock = createBox(0.48, 0.32, 0.68, darkSteelMat, 'engine_block', [0, 0.38, 0.82]);
engineGroup.add(engineBlock);

const oilPan = createBox(0.42, 0.10, 0.62, brushedAluMat, 'oil_sump_pan', [0, 0.18, 0.82]);
engineGroup.add(oilPan);

// Left Cylinder Bank (angled 30 deg outwards)
const leftBank = createBox(0.24, 0.22, 0.66, darkSteelMat, 'cylinder_bank_left', [-0.18, 0.48, 0.82], [0, 0, Math.PI / 6]);
engineGroup.add(leftBank);

// Right Cylinder Bank (angled -30 deg outwards)
const rightBank = createBox(0.24, 0.22, 0.66, darkSteelMat, 'cylinder_bank_right', [0.18, 0.48, 0.82], [0, 0, -Math.PI / 6]);
engineGroup.add(rightBank);

// Left Valve Cover (Crinkle Red)
const leftValveCover = createBox(0.22, 0.08, 0.64, redCrinkleMat, 'valve_cover_left', [-0.22, 0.58, 0.82], [0, 0, Math.PI / 6]);
engineGroup.add(leftValveCover);

// Right Valve Cover (Crinkle Red)
const rightValveCover = createBox(0.22, 0.08, 0.64, redCrinkleMat, 'valve_cover_right', [0.22, 0.58, 0.82], [0, 0, -Math.PI / 6]);
engineGroup.add(rightValveCover);

// V12 Intake Plenum & 12 Velocity Stacks
const leftPlenum = createCylinder(0.06, 0.06, 0.60, 16, carbonMat, 'intake_plenum_left', [-0.12, 0.66, 0.82], [Math.PI / 2, 0, 0]);
const rightPlenum = createCylinder(0.06, 0.06, 0.60, 16, carbonMat, 'intake_plenum_right', [0.12, 0.66, 0.82], [Math.PI / 2, 0, 0]);
engineGroup.add(leftPlenum);
engineGroup.add(rightPlenum);

// 12 Velocity Stack intake runners
for (let i = 0; i < 6; i++) {
  const zOffset = 0.56 + i * 0.10;
  const leftRunner = createCylinder(0.024, 0.032, 0.12, 12, brushedAluMat, `velocity_stack_L${i+1}`, [-0.14, 0.60, zOffset], [0, 0, -Math.PI / 8]);
  const rightRunner = createCylinder(0.024, 0.032, 0.12, 12, brushedAluMat, `velocity_stack_R${i+1}`, [0.14, 0.60, zOffset], [0, 0, Math.PI / 8]);
  engineGroup.add(leftRunner);
  engineGroup.add(rightRunner);
}

// Front Pulley Drive Belt System (z = 0.48)
const crankPulley = createCylinder(0.065, 0.065, 0.03, 24, brushedAluMat, 'crank_pulley', [0, 0.32, 0.47], [Math.PI / 2, 0, 0]);
const altPulleyLeft = createCylinder(0.045, 0.045, 0.025, 20, brushedAluMat, 'alternator_pulley', [-0.18, 0.44, 0.47], [Math.PI / 2, 0, 0]);
const pumpPulleyRight = createCylinder(0.045, 0.045, 0.025, 20, brushedAluMat, 'waterpump_pulley', [0.18, 0.44, 0.47], [Math.PI / 2, 0, 0]);
const idlerPulley = createCylinder(0.035, 0.035, 0.025, 16, darkSteelMat, 'idler_pulley', [0, 0.50, 0.47], [Math.PI / 2, 0, 0]);
engineGroup.add(crankPulley);
engineGroup.add(altPulleyLeft);
engineGroup.add(pumpPulleyRight);
engineGroup.add(idlerPulley);

// Ignition Rails & Wiring Harness
const leftIgnitionRail = createBox(0.04, 0.03, 0.58, copperDetailMat, 'ignition_rail_left', [-0.22, 0.63, 0.82]);
const rightIgnitionRail = createBox(0.04, 0.03, 0.58, copperDetailMat, 'ignition_rail_right', [0.22, 0.63, 0.82]);
engineGroup.add(leftIgnitionRail);
engineGroup.add(rightIgnitionRail);

// ----------------------------------------------------
// 2. TRANSMISSION / TRANSAXLE GEARBOX (z: 1.15 to 1.70, y: 0.22 to 0.48)
// ----------------------------------------------------
const transGroup = new THREE.Group();
transGroup.name = 'TRANSMISSION_GROUP';
transGroup.position.set(0, 0, 0);

const gearboxCase = createBox(0.36, 0.30, 0.45, brushedAluMat, 'gearbox_casing', [0, 0.34, 1.34]);
transGroup.add(gearboxCase);

const differentialHousing = createCylinder(0.16, 0.16, 0.38, 20, darkSteelMat, 'differential_housing', [0, 0.34, 1.48], [0, 0, Math.PI / 2]);
transGroup.add(differentialHousing);

// Rear Half-shaft driveshafts left and right connecting towards rear hubs (x = +-0.82)
const leftDriveShaft = createCylinder(0.025, 0.025, 0.62, 16, darkSteelMat, 'driveshaft_rear_left', [-0.48, 0.35, 1.49], [0, 0, Math.PI / 2]);
const rightDriveShaft = createCylinder(0.025, 0.025, 0.62, 16, darkSteelMat, 'driveshaft_rear_right', [0.48, 0.35, 1.49], [0, 0, Math.PI / 2]);
transGroup.add(leftDriveShaft);
transGroup.add(rightDriveShaft);

// ----------------------------------------------------
// 3. EXHAUST SYSTEM (Inconel Headers -> Collectors -> Mid-pipes)
// ----------------------------------------------------
const exhaustGroup = new THREE.Group();
exhaustGroup.name = 'EXHAUST_GROUP';

// Left Exhaust Header Manifold (6-into-1)
for (let i = 0; i < 6; i++) {
  const zOffset = 0.58 + i * 0.09;
  const headerPipe = createCylinder(0.022, 0.022, 0.22, 12, goldInconelMat, `exhaust_runner_L${i+1}`, [-0.32, 0.42, zOffset], [0, 0, Math.PI / 4]);
  exhaustGroup.add(headerPipe);
}
// Right Exhaust Header Manifold (6-into-1)
for (let i = 0; i < 6; i++) {
  const zOffset = 0.58 + i * 0.09;
  const headerPipe = createCylinder(0.022, 0.022, 0.22, 12, goldInconelMat, `exhaust_runner_R${i+1}`, [0.32, 0.42, zOffset], [0, 0, -Math.PI / 4]);
  exhaustGroup.add(headerPipe);
}

// Catalytic Converter canisters & Mid-pipes
const catLeft = createCylinder(0.065, 0.065, 0.32, 16, goldInconelMat, 'catalytic_converter_left', [-0.34, 0.32, 1.25], [Math.PI / 2, 0, 0]);
const catRight = createCylinder(0.065, 0.065, 0.32, 16, goldInconelMat, 'catalytic_converter_right', [0.34, 0.32, 1.25], [Math.PI / 2, 0, 0]);
exhaustGroup.add(catLeft);
exhaustGroup.add(catRight);

// Rear Exhaust Resonator Chamber
const rearMuffler = createBox(0.70, 0.16, 0.26, darkSteelMat, 'exhaust_muffler_box', [0, 0.36, 1.76]);
exhaustGroup.add(rearMuffler);

// ----------------------------------------------------
// 4. CHASSIS / STRUCTURAL FRAME (Carbon Monocoque & Subframes)
// ----------------------------------------------------
const chassisGroup = new THREE.Group();
chassisGroup.name = 'CHASSIS_GROUP';

// Main Carbon Monocoque Cockpit Tub (z: -0.75 to +0.45)
const monocoqueFloor = createBox(1.36, 0.08, 1.28, carbonMat, 'chassis_monocoque_floor', [0, 0.12, -0.15]);
chassisGroup.add(monocoqueFloor);

// Left & Right Structural Side Impact Sills
const leftSill = createBox(0.24, 0.32, 1.34, carbonMat, 'chassis_sill_left', [-0.68, 0.26, -0.15]);
const rightSill = createBox(0.24, 0.32, 1.34, carbonMat, 'chassis_sill_right', [0.68, 0.26, -0.15]);
chassisGroup.add(leftSill);
chassisGroup.add(rightSill);

// Front Bulkhead / Firewall
const frontBulkhead = createBox(1.10, 0.44, 0.12, carbonMat, 'chassis_front_bulkhead', [0, 0.36, -0.78]);
chassisGroup.add(frontBulkhead);

// Rear Engine Firewall Bulkhead
const rearBulkhead = createBox(1.18, 0.48, 0.12, carbonMat, 'chassis_rear_bulkhead', [0, 0.38, 0.45]);
chassisGroup.add(rearBulkhead);

// Structural Roll Hoop / B-Pillar Targa Arch
const rollHoop = createTorus(0.55, 0.045, 12, 24, Math.PI, carbonMat, 'chassis_roll_hoop', [0, 0.62, 0.38], [Math.PI, 0, 0]);
chassisGroup.add(rollHoop);

// Front Aluminum Crash Box Subframe (z: -0.78 to -1.55)
const frontSubframeL = createBox(0.08, 0.12, 0.72, brushedAluMat, 'front_subframe_rail_L', [-0.42, 0.28, -1.16]);
const frontSubframeR = createBox(0.08, 0.12, 0.72, brushedAluMat, 'front_subframe_rail_R', [0.42, 0.28, -1.16]);
const frontCrossMember = createBox(0.92, 0.08, 0.10, brushedAluMat, 'front_cross_member', [0, 0.28, -1.50]);
chassisGroup.add(frontSubframeL);
chassisGroup.add(frontSubframeR);
chassisGroup.add(frontCrossMember);

// Rear Aluminum Engine Cradle Subframe (z: +0.45 to +1.68)
const rearSubframeL = createBox(0.08, 0.12, 1.18, brushedAluMat, 'rear_subframe_rail_L', [-0.44, 0.26, 1.05]);
const rearSubframeR = createBox(0.08, 0.12, 1.18, brushedAluMat, 'rear_subframe_rail_R', [0.44, 0.26, 1.05]);
const rearCrossMember = createBox(0.96, 0.08, 0.10, brushedAluMat, 'rear_cross_member', [0, 0.28, 1.62]);
chassisGroup.add(rearSubframeL);
chassisGroup.add(rearSubframeR);
chassisGroup.add(rearCrossMember);

// Underbody Aerodynamic Venturi Diffuser Tunnels
const diffuserLeft = createBox(0.42, 0.06, 0.85, carbonMat, 'venturi_tunnel_L', [-0.38, 0.10, 1.45], [-0.14, 0, 0]);
const diffuserRight = createBox(0.42, 0.06, 0.85, carbonMat, 'venturi_tunnel_R', [0.38, 0.10, 1.45], [-0.14, 0, 0]);
chassisGroup.add(diffuserLeft);
chassisGroup.add(diffuserRight);

// ----------------------------------------------------
// 5. SUSPENSION SYSTEM (Front & Rear Double Wishbones, Dampers & Springs)
// ----------------------------------------------------
const suspensionGroup = new THREE.Group();
suspensionGroup.name = 'SUSPENSION_GROUP';

// Helper for double wishbone corner assembly
function createCornerSuspension(isFront, isLeft) {
  const cornerGroup = new THREE.Group();
  const side = isLeft ? -1 : 1;
  const sidePrefix = isLeft ? 'L' : 'R';
  const posPrefix = isFront ? 'F' : 'R';
  cornerGroup.name = `suspension_${posPrefix.toLowerCase()}${sidePrefix.toLowerCase()}`;

  const z = isFront ? -1.155 : 1.495;
  const innerX = side * 0.44;
  const outerX = side * 0.78;
  const lowerY = 0.22;
  const upperY = 0.42;

  // Lower A-Arm (Wishbone)
  const lowerArm1 = createCylinder(0.016, 0.016, 0.36, 8, brushedAluMat, `wishbone_lower_fwd_${posPrefix}${sidePrefix}`, [(innerX + outerX) / 2, lowerY, z - 0.08], [0, 0, side * (Math.PI / 2 - 0.2)]);
  const lowerArm2 = createCylinder(0.016, 0.016, 0.36, 8, brushedAluMat, `wishbone_lower_aft_${posPrefix}${sidePrefix}`, [(innerX + outerX) / 2, lowerY, z + 0.08], [0, 0, side * (Math.PI / 2 + 0.2)]);
  cornerGroup.add(lowerArm1);
  cornerGroup.add(lowerArm2);

  // Upper A-Arm (Wishbone)
  const upperArm1 = createCylinder(0.014, 0.014, 0.34, 8, brushedAluMat, `wishbone_upper_fwd_${posPrefix}${sidePrefix}`, [(innerX + outerX) / 2, upperY, z - 0.06], [0, 0, side * (Math.PI / 2 - 0.2)]);
  const upperArm2 = createCylinder(0.014, 0.014, 0.34, 8, brushedAluMat, `wishbone_upper_aft_${posPrefix}${sidePrefix}`, [(innerX + outerX) / 2, upperY, z + 0.06], [0, 0, side * (Math.PI / 2 + 0.2)]);
  cornerGroup.add(upperArm1);
  cornerGroup.add(upperArm2);

  // Wheel Hub Upright / Knuckle
  const hubUpright = createBox(0.06, 0.26, 0.08, darkSteelMat, `hub_upright_${posPrefix}${sidePrefix}`, [outerX, (lowerY + upperY) / 2, z]);
  cornerGroup.add(hubUpright);

  // Coilover Damper Rod & Helical Spring
  const damperBody = createCylinder(0.024, 0.024, 0.28, 12, darkSteelMat, `damper_body_${posPrefix}${sidePrefix}`, [side * 0.58, 0.36, z], [0, 0, -side * 0.55]);
  const coilSpring = createCylinder(0.038, 0.038, 0.20, 16, springYellowMat, `coil_spring_${posPrefix}${sidePrefix}`, [side * 0.58, 0.36, z], [0, 0, -side * 0.55]);
  cornerGroup.add(damperBody);
  cornerGroup.add(coilSpring);

  // Pushrod Link
  const pushrod = createCylinder(0.012, 0.012, 0.32, 8, carbonMat, `pushrod_${posPrefix}${sidePrefix}`, [side * 0.62, 0.30, z], [0, 0, side * 0.6]);
  cornerGroup.add(pushrod);

  return cornerGroup;
}

// Add 4 suspension corners
suspensionGroup.add(createCornerSuspension(true, true));   // Front Left
suspensionGroup.add(createCornerSuspension(true, false));  // Front Right
suspensionGroup.add(createCornerSuspension(false, true));  // Rear Left
suspensionGroup.add(createCornerSuspension(false, false)); // Rear Right

// Front & Rear Anti-Roll Sway Bars
const frontAntiRoll = createCylinder(0.018, 0.018, 0.84, 12, darkSteelMat, 'anti_roll_bar_front', [0, 0.32, -1.155], [0, 0, Math.PI / 2]);
const rearAntiRoll = createCylinder(0.018, 0.018, 0.84, 12, darkSteelMat, 'anti_roll_bar_rear', [0, 0.34, 1.495], [0, 0, Math.PI / 2]);
suspensionGroup.add(frontAntiRoll);
suspensionGroup.add(rearAntiRoll);

// Add all major groups to root scene
scene.add(chassisGroup);
scene.add(engineGroup);
scene.add(transGroup);
scene.add(exhaustGroup);
scene.add(suspensionGroup);

// Export to binary GLB
const exporter = new GLTFExporter();
exporter.parse(
  scene,
  (gltfBinary) => {
    const outDir = path.join(process.cwd(), 'public/models');
    if (!fs.existsSync(outDir)) {
      fs.mkdirSync(outDir, { recursive: true });
    }
    const outPath = path.join(outDir, 'mechanical.glb');
    fs.writeFileSync(outPath, Buffer.from(gltfBinary));
    console.log('SUCCESS: mechanical.glb generated at', outPath, 'Bytes:', gltfBinary.byteLength);

    const distPath = path.join(process.cwd(), 'dist/models');
    if (fs.existsSync(distPath)) {
      fs.writeFileSync(path.join(distPath, 'mechanical.glb'), Buffer.from(gltfBinary));
      console.log('SUCCESS: copied to dist/models/mechanical.glb');
    }
  },
  (err) => {
    console.error('ERROR during GLTF export:', err);
    process.exit(1);
  },
  { binary: true }
);
