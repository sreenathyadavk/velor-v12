import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import fs from 'fs';
import path from 'path';

// Polyfill minimal browser globals for GLTFExporter in Node.js
if (typeof globalThis.FileReader === 'undefined') {
  globalThis.FileReader = class FileReader {
    readAsArrayBuffer(blob) {
      this.result = blob;
      if (this.onload) this.onload({ target: this });
    }
  };
}

console.log('Generating high-realism mechanical engineering assembly GLB...');

const root = new THREE.Group();
root.name = 'MechanicalRoot';

// ==========================================
// PBR MATERIAL PALETTE (Authentic Automotive)
// ==========================================
const matDarkGraphiteCast = new THREE.MeshStandardMaterial({
  name: 'Dark_Graphite_Cast_Magnesium',
  color: new THREE.Color('#22252a'),
  metalness: 0.88,
  roughness: 0.35,
});

const matMachinedSilver = new THREE.MeshStandardMaterial({
  name: 'Machined_Aluminium',
  color: new THREE.Color('#8a909a'),
  metalness: 0.92,
  roughness: 0.25,
});

const matBilletAlloy = new THREE.MeshStandardMaterial({
  name: 'Billet_Aircraft_Alloy',
  color: new THREE.Color('#9ea5b0'),
  metalness: 0.94,
  roughness: 0.20,
});

const matCarbonChassis = new THREE.MeshStandardMaterial({
  name: 'Autoclaved_Carbon_Fiber',
  color: new THREE.Color('#141619'),
  metalness: 0.35,
  roughness: 0.32,
});

const matValveCoverCrimson = new THREE.MeshStandardMaterial({
  name: 'Crinkle_Crimson_Valve_Cover',
  color: new THREE.Color('#580e14'),
  metalness: 0.40,
  roughness: 0.45,
});

const matTitaniumExhaust = new THREE.MeshStandardMaterial({
  name: 'Heat_Treated_Titanium',
  color: new THREE.Color('#9a8a78'),
  metalness: 0.88,
  roughness: 0.28,
});

const matExhaustHotBurn = new THREE.MeshStandardMaterial({
  name: 'Titanium_Heat_Burn',
  color: new THREE.Color('#685868'),
  metalness: 0.85,
  roughness: 0.30,
});

const matRubberBlack = new THREE.MeshStandardMaterial({
  name: 'Vulcanized_Synthetic_Rubber',
  color: new THREE.Color('#121315'),
  metalness: 0.05,
  roughness: 0.88,
});

const matCompetitionSpring = new THREE.MeshStandardMaterial({
  name: 'Competition_Coil_Spring',
  color: new THREE.Color('#262930'),
  metalness: 0.70,
  roughness: 0.35,
});

const matPolishedChrome = new THREE.MeshStandardMaterial({
  name: 'Polished_Chrome_Damper_Shaft',
  color: new THREE.Color('#d8dde6'),
  metalness: 0.98,
  roughness: 0.10,
});

const matCopperIgnition = new THREE.MeshStandardMaterial({
  name: 'Anodized_Ignition_Rail',
  color: new THREE.Color('#782218'),
  metalness: 0.75,
  roughness: 0.30,
});

// Helper for helical coil spring
function createHelicalSpringGeometry(radius, pitch, turns, tubeRadius, tubularSegments = 120) {
  const points = [];
  const totalPoints = turns * 32;
  const height = turns * pitch;
  for (let i = 0; i <= totalPoints; i++) {
    const t = i / totalPoints;
    const angle = t * turns * Math.PI * 2;
    const x = Math.cos(angle) * radius;
    const y = (t - 0.5) * height;
    const z = Math.sin(angle) * radius;
    points.push(new THREE.Vector3(x, y, z));
  }
  const curve = new THREE.CatmullRomCurve3(points);
  return new THREE.TubeGeometry(curve, tubularSegments, tubeRadius, 10, false);
}

// Helper for trumpet velocity stack
function createVelocityStackGeometry(height = 0.08, baseR = 0.022, topR = 0.034) {
  const points = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    const y = t * height;
    // Bellmouth flare at the top
    const r = baseR + Math.pow(t, 2.5) * (topR - baseR);
    points.push(new THREE.Vector2(r, y));
  }
  return new THREE.LatheGeometry(points, 24);
}

// ==========================================
// 1. ENGINE GROUP (V12 65° Powertrain)
// ==========================================
const engineGroup = new THREE.Group();
engineGroup.name = 'ENGINE_GROUP';
engineGroup.position.set(0, 0.42, 0.45); // Mid-rear engine bay placement

// Engine Crankcase Block (Dark graphite cast magnesium with ribbed cooling webs)
const crankcaseGeom = new THREE.BoxGeometry(0.38, 0.28, 0.68);
const engineBlock = new THREE.Mesh(crankcaseGeom, matDarkGraphiteCast);
engineBlock.name = 'engine_block';
engineBlock.position.set(0, 0, 0);
engineGroup.add(engineBlock);

// Longitudinal cooling fins along crankcase
for (let f = -0.28; f <= 0.28; f += 0.07) {
  const finGeom = new THREE.BoxGeometry(0.40, 0.012, 0.04);
  const finL = new THREE.Mesh(finGeom, matMachinedSilver);
  finL.name = `crank_fin_${f.toFixed(2)}`;
  finL.position.set(0, -0.05, f);
  engineGroup.add(finL);
}

// Dry Sump Oil Pan
const sumpGeom = new THREE.BoxGeometry(0.34, 0.07, 0.62);
const oilSump = new THREE.Mesh(sumpGeom, matMachinedSilver);
oilSump.name = 'oil_sump_pan';
oilSump.position.set(0, -0.175, 0);
engineGroup.add(oilSump);

// Starter Motor & Oil Filter Canister
const starterGeom = new THREE.CylinderGeometry(0.045, 0.045, 0.16, 16);
const starter = new THREE.Mesh(starterGeom, matDarkGraphiteCast);
starter.name = 'starter_motor';
starter.rotation.x = Math.PI / 2;
starter.position.set(0.18, -0.08, -0.18);
engineGroup.add(starter);

const filterGeom = new THREE.CylinderGeometry(0.04, 0.04, 0.12, 16);
const filter = new THREE.Mesh(filterGeom, matValveCoverCrimson);
filter.name = 'oil_filter_canister';
filter.position.set(-0.19, -0.06, 0.12);
engineGroup.add(filter);

// 65° V-Angle Cylinder Banks (Left: -32.5 deg, Right: +32.5 deg)
const bankVAngle = (32.5 * Math.PI) / 180;
const cylBankGeom = new THREE.BoxGeometry(0.18, 0.19, 0.64);

// Left Cylinder Bank
const cylBankL = new THREE.Mesh(cylBankGeom, matMachinedSilver);
cylBankL.name = 'cylinder_bank_left';
cylBankL.position.set(-0.16, 0.13, 0);
cylBankL.rotation.z = bankVAngle;
engineGroup.add(cylBankL);

// Right Cylinder Bank
const cylBankR = new THREE.Mesh(cylBankGeom, matMachinedSilver);
cylBankR.name = 'cylinder_bank_right';
cylBankR.position.set(0.16, 0.13, 0);
cylBankR.rotation.z = -bankVAngle;
engineGroup.add(cylBankR);

// Valve Covers (Crinkle Crimson with longitudinal machined fins)
const valveCoverGeom = new THREE.BoxGeometry(0.16, 0.06, 0.63);

const valveCoverL = new THREE.Mesh(valveCoverGeom, matValveCoverCrimson);
valveCoverL.name = 'valve_cover_left';
valveCoverL.position.set(-0.215, 0.22, 0);
valveCoverL.rotation.z = bankVAngle;
engineGroup.add(valveCoverL);

const valveCoverR = new THREE.Mesh(valveCoverGeom, matValveCoverCrimson);
valveCoverR.name = 'valve_cover_right';
valveCoverR.position.set(0.215, 0.22, 0);
valveCoverR.rotation.z = -bankVAngle;
engineGroup.add(valveCoverR);

// Longitudinal Valve Cover Ribs & V12 Insignia Strips
const ribGeom = new THREE.BoxGeometry(0.015, 0.01, 0.58);
const ribL = new THREE.Mesh(ribGeom, matMachinedSilver);
ribL.name = 'valve_cover_rib_left';
ribL.position.set(-0.225, 0.25, 0);
ribL.rotation.z = bankVAngle;
engineGroup.add(ribL);

const ribR = new THREE.Mesh(ribGeom, matMachinedSilver);
ribR.name = 'valve_cover_rib_right';
ribR.position.set(0.225, 0.25, 0);
ribR.rotation.z = -bankVAngle;
engineGroup.add(ribR);

// Dual Carbon Fiber Intake Plenums
const plenumGeom = new THREE.CylinderGeometry(0.055, 0.065, 0.58, 20);
const plenumL = new THREE.Mesh(plenumGeom, matCarbonChassis);
plenumL.name = 'intake_plenum_left';
plenumL.rotation.x = Math.PI / 2;
plenumL.position.set(-0.075, 0.32, 0);
engineGroup.add(plenumL);

const plenumR = new THREE.Mesh(plenumGeom, matCarbonChassis);
plenumR.name = 'intake_plenum_right';
plenumR.rotation.x = Math.PI / 2;
plenumR.position.set(0.075, 0.32, 0);
engineGroup.add(plenumR);

// 12 High-Chroma Trumpet Velocity Stacks
const stackGeom = createVelocityStackGeometry(0.065, 0.018, 0.028);
const zOffsets = [-0.22, -0.13, -0.04, 0.05, 0.14, 0.23];

zOffsets.forEach((z, idx) => {
  const stackL = new THREE.Mesh(stackGeom, matBilletAlloy);
  stackL.name = `velocity_stack_L${idx + 1}`;
  stackL.position.set(-0.075, 0.34, z);
  engineGroup.add(stackL);

  const stackR = new THREE.Mesh(stackGeom, matBilletAlloy);
  stackR.name = `velocity_stack_R${idx + 1}`;
  stackR.position.set(0.075, 0.34, z);
  engineGroup.add(stackR);
});

// Dual Anodized Fuel / Ignition Rails
const railGeom = new THREE.BoxGeometry(0.02, 0.02, 0.58);
const ignRailL = new THREE.Mesh(railGeom, matCopperIgnition);
ignRailL.name = 'ignition_rail_left';
ignRailL.position.set(-0.13, 0.26, 0);
engineGroup.add(ignRailL);

const ignRailR = new THREE.Mesh(railGeom, matCopperIgnition);
ignRailR.name = 'ignition_rail_right';
ignRailR.position.set(0.13, 0.26, 0);
engineGroup.add(ignRailR);

// Front Accessory Drive (Pulleys + Serpentine Belt)
const frontDriveZ = -0.35;
const crankPulleyGeom = new THREE.CylinderGeometry(0.075, 0.075, 0.025, 24);
const crankPulley = new THREE.Mesh(crankPulleyGeom, matBilletAlloy);
crankPulley.name = 'crank_pulley';
crankPulley.rotation.x = Math.PI / 2;
crankPulley.position.set(0, -0.03, frontDriveZ);
engineGroup.add(crankPulley);

const altPulleyGeom = new THREE.CylinderGeometry(0.045, 0.045, 0.022, 20);
const altPulley = new THREE.Mesh(altPulleyGeom, matMachinedSilver);
altPulley.name = 'alternator_pulley';
altPulley.rotation.x = Math.PI / 2;
altPulley.position.set(0.15, 0.12, frontDriveZ);
engineGroup.add(altPulley);

const altBodyGeom = new THREE.CylinderGeometry(0.065, 0.065, 0.12, 20);
const altBody = new THREE.Mesh(altBodyGeom, matDarkGraphiteCast);
altBody.name = 'alternator_housing';
altBody.rotation.x = Math.PI / 2;
altBody.position.set(0.15, 0.12, frontDriveZ + 0.07);
engineGroup.add(altBody);

const waterPulleyGeom = new THREE.CylinderGeometry(0.05, 0.05, 0.022, 20);
const waterPulley = new THREE.Mesh(waterPulleyGeom, matBilletAlloy);
waterPulley.name = 'waterpump_pulley';
waterPulley.rotation.x = Math.PI / 2;
waterPulley.position.set(-0.14, 0.08, frontDriveZ);
engineGroup.add(waterPulley);

const idlerPulleyGeom = new THREE.CylinderGeometry(0.035, 0.035, 0.022, 18);
const idlerPulley = new THREE.Mesh(idlerPulleyGeom, matMachinedSilver);
idlerPulley.name = 'idler_pulley';
idlerPulley.rotation.x = Math.PI / 2;
idlerPulley.position.set(0, 0.18, frontDriveZ);
engineGroup.add(idlerPulley);

// Continuous Serpentine Drive Belt Path
const beltPoints = [
  new THREE.Vector3(0, -0.105, frontDriveZ),
  new THREE.Vector3(0.075, -0.03, frontDriveZ),
  new THREE.Vector3(0.15, 0.075, frontDriveZ),
  new THREE.Vector3(0.195, 0.12, frontDriveZ),
  new THREE.Vector3(0.15, 0.165, frontDriveZ),
  new THREE.Vector3(0.035, 0.215, frontDriveZ),
  new THREE.Vector3(-0.035, 0.215, frontDriveZ),
  new THREE.Vector3(-0.14, 0.13, frontDriveZ),
  new THREE.Vector3(-0.19, 0.08, frontDriveZ),
  new THREE.Vector3(-0.14, 0.03, frontDriveZ),
  new THREE.Vector3(-0.075, -0.03, frontDriveZ),
];
const beltCurve = new THREE.CatmullRomCurve3(beltPoints, true);
const beltGeom = new THREE.TubeGeometry(beltCurve, 48, 0.008, 6, true);
const serpentineBelt = new THREE.Mesh(beltGeom, matRubberBlack);
serpentineBelt.name = 'serpentine_belt';
engineGroup.add(serpentineBelt);

root.add(engineGroup);

// ==========================================
// 2. TRANSMISSION GROUP (8-Speed Dual-Clutch)
// ==========================================
const transGroup = new THREE.Group();
transGroup.name = 'TRANSMISSION_GROUP';
transGroup.position.set(0, 0.38, 1.05); // Immediately behind engine block

// Gearbox Main Casing (Ribbed cast aluminum with structural longitudinal webs)
const gearboxGeom = new THREE.BoxGeometry(0.32, 0.28, 0.46);
const gearbox = new THREE.Mesh(gearboxGeom, matDarkGraphiteCast);
gearbox.name = 'gearbox_casing';
gearbox.position.set(0, 0, 0);
transGroup.add(gearbox);

// Gearbox Ribbing
for (let r = -0.16; r <= 0.16; r += 0.08) {
  const gFinGeom = new THREE.BoxGeometry(0.34, 0.30, 0.015);
  const gFin = new THREE.Mesh(gFinGeom, matMachinedSilver);
  gFin.name = `trans_fin_${r.toFixed(2)}`;
  gFin.position.set(0, 0, r);
  transGroup.add(gFin);
}

// Differential & Final Drive Housing
const diffGeom = new THREE.CylinderGeometry(0.13, 0.13, 0.34, 20);
const diff = new THREE.Mesh(diffGeom, matDarkGraphiteCast);
diff.name = 'differential_housing';
diff.rotation.z = Math.PI / 2;
diff.position.set(0, -0.02, 0.14);
transGroup.add(diff);

// Output Flanges & Rear Driveshafts with Rubber Boots
const driveShaftGeom = new THREE.CylinderGeometry(0.022, 0.022, 0.32, 16);
const bootGeom = new THREE.CylinderGeometry(0.04, 0.028, 0.08, 16);

const shaftL = new THREE.Mesh(driveShaftGeom, matMachinedSilver);
shaftL.name = 'driveshaft_rear_left';
shaftL.rotation.z = Math.PI / 2;
shaftL.position.set(-0.32, -0.02, 0.14);
transGroup.add(shaftL);

const bootL = new THREE.Mesh(bootGeom, matRubberBlack);
bootL.name = 'driveshaft_boot_L';
bootL.rotation.z = Math.PI / 2;
bootL.position.set(-0.20, -0.02, 0.14);
transGroup.add(bootL);

const shaftR = new THREE.Mesh(driveShaftGeom, matMachinedSilver);
shaftR.name = 'driveshaft_rear_right';
shaftR.rotation.z = Math.PI / 2;
shaftR.position.set(0.32, -0.02, 0.14);
transGroup.add(shaftR);

const bootR = new THREE.Mesh(bootGeom, matRubberBlack);
bootR.name = 'driveshaft_boot_R';
bootR.rotation.z = Math.PI / 2;
bootR.position.set(0.20, -0.02, 0.14);
transGroup.add(bootR);

root.add(transGroup);

// ==========================================
// 3. EXHAUST GROUP (12 Titanium Curved Runners)
// ==========================================
const exhaustGroup = new THREE.Group();
exhaustGroup.name = 'EXHAUST_GROUP';
exhaustGroup.position.set(0, 0.38, 0.45); // Aligned to engine headers

// Function to generate smooth 3D curved tubular header for each cylinder
function createExhaustRunner(side, cylIdx, zPos) {
  const isLeft = side === 'L';
  const xSign = isLeft ? -1 : 1;
  const startX = xSign * 0.22;
  const startY = 0.14;
  const startZ = zPos;

  // Header tube loops outward, curves down, and merges backward into collector
  const p0 = new THREE.Vector3(startX, startY, startZ);
  const p1 = new THREE.Vector3(startX + xSign * 0.08, startY - 0.04, startZ + 0.02);
  const p2 = new THREE.Vector3(startX + xSign * 0.11, startY - 0.12, startZ + 0.08);
  const p3 = new THREE.Vector3(startX + xSign * 0.09, startY - 0.18, 0.32 + cylIdx * 0.02);
  const p4 = new THREE.Vector3(startX + xSign * 0.06, -0.08, 0.48);

  const curve = new THREE.CatmullRomCurve3([p0, p1, p2, p3, p4]);
  const geom = new THREE.TubeGeometry(curve, 32, 0.016, 12, false);
  const mat = cylIdx % 2 === 0 ? matTitaniumExhaust : matExhaustHotBurn;
  const mesh = new THREE.Mesh(geom, mat);
  mesh.name = `exhaust_runner_${side}${cylIdx + 1}`;
  return mesh;
}

zOffsets.forEach((z, idx) => {
  exhaustGroup.add(createExhaustRunner('L', idx, z));
  exhaustGroup.add(createExhaustRunner('R', idx, z));
});

// Dual Catalytic Converters
const catGeom = new THREE.CylinderGeometry(0.065, 0.065, 0.26, 18);
const catL = new THREE.Mesh(catGeom, matTitaniumExhaust);
catL.name = 'catalytic_converter_left';
catL.rotation.x = Math.PI / 2;
catL.position.set(-0.24, 0.02, 0.68);
exhaustGroup.add(catL);

const catR = new THREE.Mesh(catGeom, matTitaniumExhaust);
catR.name = 'catalytic_converter_right';
catR.rotation.x = Math.PI / 2;
catR.position.set(0.24, 0.02, 0.68);
exhaustGroup.add(catR);

// Rear Exhaust Resonator / Silencer Box
const mufflerGeom = new THREE.BoxGeometry(0.56, 0.14, 0.24);
const muffler = new THREE.Mesh(mufflerGeom, matDarkGraphiteCast);
muffler.name = 'exhaust_muffler_box';
muffler.position.set(0, 0.06, 1.02);
exhaustGroup.add(muffler);

// Quad Inconel Exhaust Tips
[-0.14, -0.05, 0.05, 0.14].forEach((x, idx) => {
  const tipGeom = new THREE.CylinderGeometry(0.038, 0.036, 0.16, 20, 1, true);
  const tip = new THREE.Mesh(tipGeom, matTitaniumExhaust);
  tip.name = `exhaust_tailpipe_${idx + 1}`;
  tip.rotation.x = Math.PI / 2;
  tip.position.set(x, 0.06, 1.18);
  exhaustGroup.add(tip);
});

root.add(exhaustGroup);

// ==========================================
// 4. CHASSIS GROUP (Carbon Monocoque Tub)
// ==========================================
const chassisGroup = new THREE.Group();
chassisGroup.name = 'CHASSIS_GROUP';

// Monocoque Passenger Cell Floor & Central Tunnel
const floorGeom = new THREE.BoxGeometry(1.24, 0.045, 1.72);
const floor = new THREE.Mesh(floorGeom, matCarbonChassis);
floor.name = 'chassis_monocoque_floor';
floor.position.set(0, 0.12, -0.22);
chassisGroup.add(floor);

// High-Strength Carbon Sills (Side impact structures)
const sillGeom = new THREE.BoxGeometry(0.18, 0.24, 1.68);
const sillL = new THREE.Mesh(sillGeom, matCarbonChassis);
sillL.name = 'chassis_sill_left';
sillL.position.set(-0.64, 0.24, -0.22);
chassisGroup.add(sillL);

const sillR = new THREE.Mesh(sillGeom, matCarbonChassis);
sillR.name = 'chassis_sill_right';
sillR.position.set(0.64, 0.24, -0.22);
chassisGroup.add(sillR);

// Front Crash Bulkhead
const frontBulkheadGeom = new THREE.BoxGeometry(1.10, 0.36, 0.06);
const frontBulkhead = new THREE.Mesh(frontBulkheadGeom, matCarbonChassis);
frontBulkhead.name = 'chassis_front_bulkhead';
frontBulkhead.position.set(0, 0.30, -1.04);
chassisGroup.add(frontBulkhead);

// Rear Engine Bay Structural Firewall
const rearBulkheadGeom = new THREE.BoxGeometry(1.18, 0.48, 0.06);
const rearBulkhead = new THREE.Mesh(rearBulkheadGeom, matCarbonChassis);
rearBulkhead.name = 'chassis_rear_bulkhead';
rearBulkhead.position.set(0, 0.36, 0.60);
chassisGroup.add(rearBulkhead);

// Structural Carbon Roll Hoop / Roof Halo
const haloPoints = [
  new THREE.Vector3(-0.48, 0.36, 0.10),
  new THREE.Vector3(-0.46, 0.88, 0.10),
  new THREE.Vector3(-0.25, 0.98, 0.10),
  new THREE.Vector3(0.25, 0.98, 0.10),
  new THREE.Vector3(0.46, 0.88, 0.10),
  new THREE.Vector3(0.48, 0.36, 0.10),
];
const haloCurve = new THREE.CatmullRomCurve3(haloPoints);
const haloGeom = new THREE.TubeGeometry(haloCurve, 24, 0.038, 12, false);
const halo = new THREE.Mesh(haloGeom, matCarbonChassis);
halo.name = 'chassis_roll_hoop';
chassisGroup.add(halo);

// Front Aluminum Subframe Rails
const railFwdGeom = new THREE.BoxGeometry(0.06, 0.06, 0.84);
const railFL = new THREE.Mesh(railFwdGeom, matBilletAlloy);
railFL.name = 'front_subframe_rail_L';
railFL.position.set(-0.36, 0.22, -1.44);
chassisGroup.add(railFL);

const railFR = new THREE.Mesh(railFwdGeom, matBilletAlloy);
railFR.name = 'front_subframe_rail_R';
railFR.position.set(0.36, 0.22, -1.44);
chassisGroup.add(railFR);

const crossFGeom = new THREE.BoxGeometry(0.78, 0.05, 0.05);
const crossF = new THREE.Mesh(crossFGeom, matBilletAlloy);
crossF.name = 'front_cross_member';
crossF.position.set(0, 0.22, -1.82);
chassisGroup.add(crossF);

// Rear Engine Subframe Lattice Rails
const railRearGeom = new THREE.BoxGeometry(0.06, 0.06, 0.96);
const railRL = new THREE.Mesh(railRearGeom, matBilletAlloy);
railRL.name = 'rear_subframe_rail_L';
railRL.position.set(-0.38, 0.24, 1.05);
chassisGroup.add(railRL);

const railRR = new THREE.Mesh(railRearGeom, matBilletAlloy);
railRR.name = 'rear_subframe_rail_R';
railRR.position.set(0.38, 0.24, 1.05);
chassisGroup.add(railRR);

const crossRGeom = new THREE.BoxGeometry(0.82, 0.05, 0.05);
const crossR = new THREE.Mesh(crossRGeom, matBilletAlloy);
crossR.name = 'rear_cross_member';
crossR.position.set(0, 0.24, 1.50);
chassisGroup.add(crossR);

// Underbody Venturi Aerodynamic Tunnels
const tunnelGeom = new THREE.BoxGeometry(0.42, 0.04, 1.10);
const tunnelL = new THREE.Mesh(tunnelGeom, matCarbonChassis);
tunnelL.name = 'venturi_tunnel_L';
tunnelL.rotation.x = -0.06;
tunnelL.position.set(-0.38, 0.10, 0.95);
chassisGroup.add(tunnelL);

const tunnelR = new THREE.Mesh(tunnelGeom, matCarbonChassis);
tunnelR.name = 'venturi_tunnel_R';
tunnelR.rotation.x = -0.06;
tunnelR.position.set(0.38, 0.10, 0.95);
chassisGroup.add(tunnelR);

root.add(chassisGroup);

// ==========================================
// 5. SUSPENSION CORNERS (Pushrod + Double Wishbone)
// ==========================================
const suspensionGroup = new THREE.Group();
suspensionGroup.name = 'SUSPENSION_GROUP';

function createCornerSuspension(corner, posX, posY, posZ, isFront) {
  const cornerGroup = new THREE.Group();
  cornerGroup.name = `suspension_${corner.toLowerCase()}`;
  cornerGroup.position.set(posX, posY, posZ);

  const xSign = posX > 0 ? 1 : -1;

  // Forged Aero Wishbones (A-arms)
  const armGeom = new THREE.CylinderGeometry(0.016, 0.016, 0.36, 12);

  // Lower A-Arm
  const lowerFwd = new THREE.Mesh(armGeom, matBilletAlloy);
  lowerFwd.name = `wishbone_lower_fwd_${corner}`;
  lowerFwd.rotation.z = xSign * (Math.PI / 2.3);
  lowerFwd.rotation.y = 0.3;
  lowerFwd.position.set(xSign * 0.16, -0.06, -0.08);
  cornerGroup.add(lowerFwd);

  const lowerAft = new THREE.Mesh(armGeom, matBilletAlloy);
  lowerAft.name = `wishbone_lower_aft_${corner}`;
  lowerAft.rotation.z = xSign * (Math.PI / 2.3);
  lowerAft.rotation.y = -0.3;
  lowerAft.position.set(xSign * 0.16, -0.06, 0.08);
  cornerGroup.add(lowerAft);

  // Upper A-Arm
  const upperFwd = new THREE.Mesh(armGeom, matBilletAlloy);
  upperFwd.name = `wishbone_upper_fwd_${corner}`;
  upperFwd.rotation.z = xSign * (Math.PI / 2.3);
  upperFwd.rotation.y = 0.3;
  upperFwd.position.set(xSign * 0.16, 0.10, -0.07);
  cornerGroup.add(upperFwd);

  const upperAft = new THREE.Mesh(armGeom, matBilletAlloy);
  upperAft.name = `wishbone_upper_aft_${corner}`;
  upperAft.rotation.z = xSign * (Math.PI / 2.3);
  upperAft.rotation.y = -0.3;
  upperAft.position.set(xSign * 0.16, 0.10, 0.07);
  cornerGroup.add(upperAft);

  // CNC Billet Upright / Wheel Hub Carrier
  const uprightGeom = new THREE.BoxGeometry(0.06, 0.26, 0.08);
  const upright = new THREE.Mesh(uprightGeom, matMachinedSilver);
  upright.name = `hub_upright_${corner}`;
  upright.position.set(xSign * 0.34, 0.02, 0);
  cornerGroup.add(upright);

  // Pushrod linking hub upright to inboard coilover
  const pushrodCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(xSign * 0.32, -0.04, 0),
    new THREE.Vector3(xSign * 0.08, 0.22, isFront ? 0.08 : -0.08),
  ]);
  const pushrodGeom = new THREE.TubeGeometry(pushrodCurve, 16, 0.012, 10, false);
  const pushrod = new THREE.Mesh(pushrodGeom, matCarbonChassis);
  pushrod.name = `pushrod_${corner}`;
  cornerGroup.add(pushrod);

  // Inboard Coilover Damper Assembly
  const damperBodyGeom = new THREE.CylinderGeometry(0.024, 0.024, 0.24, 16);
  const damperBody = new THREE.Mesh(damperBodyGeom, matDarkGraphiteCast);
  damperBody.name = `damper_body_${corner}`;
  damperBody.rotation.z = xSign * 0.65;
  damperBody.position.set(xSign * 0.08, 0.24, 0);
  cornerGroup.add(damperBody);

  // Chrome Damper Shaft
  const shaftGeom = new THREE.CylinderGeometry(0.012, 0.012, 0.12, 12);
  const shaft = new THREE.Mesh(shaftGeom, matPolishedChrome);
  shaft.name = `damper_shaft_${corner}`;
  shaft.rotation.z = xSign * 0.65;
  shaft.position.set(xSign * 0.14, 0.28, 0);
  cornerGroup.add(shaft);

  // Helical Progressive Coil Spring
  const springGeom = createHelicalSpringGeometry(0.036, 0.024, 6, 0.007, 80);
  const spring = new THREE.Mesh(springGeom, matCompetitionSpring);
  spring.name = `coil_spring_${corner}`;
  spring.rotation.z = xSign * 0.65;
  spring.position.set(xSign * 0.08, 0.24, 0);
  cornerGroup.add(spring);

  return cornerGroup;
}

// Add 4 independent suspension corners
suspensionGroup.add(createCornerSuspension('FL', -0.42, 0.32, -1.35, true));
suspensionGroup.add(createCornerSuspension('FR', 0.42, 0.32, -1.35, true));
suspensionGroup.add(createCornerSuspension('RL', -0.42, 0.34, 1.15, false));
suspensionGroup.add(createCornerSuspension('RR', 0.42, 0.34, 1.15, false));

// Front & Rear Anti-Roll Sway Bars
const arbFwdGeom = new THREE.CylinderGeometry(0.018, 0.018, 0.84, 16);
const arbF = new THREE.Mesh(arbFwdGeom, matBilletAlloy);
arbF.name = 'anti_roll_bar_front';
arbF.rotation.z = Math.PI / 2;
arbF.position.set(0, 0.26, -1.35);
suspensionGroup.add(arbF);

const arbR = new THREE.Mesh(arbFwdGeom, matBilletAlloy);
arbR.name = 'anti_roll_bar_rear';
arbR.rotation.z = Math.PI / 2;
arbR.position.set(0, 0.28, 1.15);
suspensionGroup.add(arbR);

root.add(suspensionGroup);

// ==========================================
// EXPORT TO GLB
// ==========================================
const exporter = new GLTFExporter();
exporter.parse(
  root,
  (gltf) => {
    const outputPath = path.resolve(process.cwd(), 'public/models/mechanical.glb');
    fs.writeFileSync(outputPath, Buffer.from(gltf));
    console.log(`✅ High-realism mechanical GLB successfully generated at: ${outputPath} (${(gltf.byteLength / 1024).toFixed(1)} KB)`);
  },
  (error) => {
    console.error('Failed to export GLB:', error);
  },
  { binary: true }
);
