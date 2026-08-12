import type { SimulationDef } from "./types";

const GOLDEN_ANGLE = 2.399963229728653;

const singularityField: SimulationDef = {
  id: "singularity-field",
  name: "Singularity Field",
  simulate: ({ i, count, target, color, time, THREE, addControl, setInfo, annotate }) => {
    const rotSpeed = addControl("sf-rot", "Rotation Speed", 0, 3, 0.6);
    const turbulence = addControl("sf-turb", "Turbulence", 0, 2, 0.5);
    const radiusScale = addControl("sf-radius", "Field Radius", 4, 16, 9);

    const t = i / Math.max(count - 1, 1);
    const layer = i % 7;
    const phi = Math.acos(1 - 2 * t);
    const theta = GOLDEN_ANGLE * i;

    const swirl = time * rotSpeed + layer * 0.35;
    const wobble = Math.sin(phi * 5 + swirl) * turbulence;
    const radius = radiusScale * (0.55 + 0.45 * Math.sin(phi * 2 + swirl * 0.5)) + wobble;

    const sinPhi = Math.sin(phi);
    const x = radius * sinPhi * Math.cos(theta + swirl);
    const y = radius * Math.cos(phi) * 0.8 + Math.sin(theta * 0.5 + time * 0.4) * 0.6;
    const z = radius * sinPhi * Math.sin(theta + swirl);
    target.set(x, y, z);

    const hueRaw = 0.55 + 0.15 * Math.sin(phi * 3 + swirl) + t * 0.1;
    const hue = ((hueRaw % 1) + 1) % 1;
    const light = Math.min(Math.max(0.45 + 0.25 * Math.sin(theta * 0.7 + time) * 0.5, 0.25), 0.75);
    color.setHSL(hue, 0.85, light);

    if (i === 0) {
      setInfo(
        "Singularity Field",
        "20,000 particles orbiting a spherical attractor, distributed by the golden angle and shaped by layered turbulence."
      );
      annotate("sf-core", new THREE.Vector3(0, 0, 0), "Singularity");
    }
  },
};

const interferenceLattice: SimulationDef = {
  id: "interference-lattice",
  name: "Interference Lattice",
  simulate: ({ i, count, target, color, time, THREE, addControl, setInfo, annotate }) => {
    const freq = addControl("il-freq", "Wave Frequency", 0.5, 4, 1.6);
    const amp = addControl("il-amp", "Amplitude", 0, 6, 2.2);
    const spread = addControl("il-spread", "Lattice Spread", 8, 30, 18);

    const cols = Math.max(1, Math.round(Math.sqrt(count)));
    const rows = Math.max(1, Math.ceil(count / cols));
    const col = i % cols;
    const row = Math.floor(i / cols);

    const u = cols > 1 ? col / (cols - 1) - 0.5 : 0;
    const v = rows > 1 ? row / (rows - 1) - 0.5 : 0;

    const px = u * spread;
    const pz = v * spread;

    const sourceAx = -spread * 0.28;
    const sourceAz = 0;
    const sourceBx = spread * 0.28;
    const sourceBz = 0;

    const dxA = px - sourceAx;
    const dzA = pz - sourceAz;
    const dxB = px - sourceBx;
    const dzB = pz - sourceBz;

    const distA = Math.sqrt(dxA * dxA + dzA * dzA) + 0.0001;
    const distB = Math.sqrt(dxB * dxB + dzB * dzB) + 0.0001;

    const waveA = Math.sin(distA * freq - time * 2.2) / (1 + distA * 0.08);
    const waveB = Math.sin(distB * freq - time * 2.2) / (1 + distB * 0.08);
    const sum = waveA + waveB;

    target.set(px, sum * amp, pz);

    const intensity = Math.min(Math.max((sum + 2) / 4, 0), 1);
    color.setHSL(0.52 + intensity * 0.18, 0.75, 0.25 + intensity * 0.45);

    if (i === 0) {
      setInfo(
        "Interference Lattice",
        "Two coherent wave sources rippling across a 20,000-point lattice; height and color trace the superposed amplitude."
      );
      annotate("il-src-a", new THREE.Vector3(sourceAx, 0, sourceAz), "Emitter A");
      annotate("il-src-b", new THREE.Vector3(sourceBx, 0, sourceBz), "Emitter B");
    }
  },
};

export const simulations: SimulationDef[] = [singularityField, interferenceLattice];
