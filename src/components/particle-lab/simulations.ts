import type { SimulateFn } from "./types";

const WAVE_FREQUENCY = 1.86;
const AMPLITUDE = 3.96;
const LATTICE_SPREAD = 20.1;

export const simulateInterferenceLattice: SimulateFn = ({ i, count, target, color, time }) => {
  const cols = Math.max(1, Math.round(Math.sqrt(count)));
  const rows = Math.max(1, Math.ceil(count / cols));
  const col = i % cols;
  const row = Math.floor(i / cols);

  const u = cols > 1 ? col / (cols - 1) - 0.5 : 0;
  const v = rows > 1 ? row / (rows - 1) - 0.5 : 0;

  const px = u * LATTICE_SPREAD;
  const pz = v * LATTICE_SPREAD;

  const sourceAx = -LATTICE_SPREAD * 0.28;
  const sourceAz = 0;
  const sourceBx = LATTICE_SPREAD * 0.28;
  const sourceBz = 0;

  const dxA = px - sourceAx;
  const dzA = pz - sourceAz;
  const dxB = px - sourceBx;
  const dzB = pz - sourceBz;

  const distA = Math.sqrt(dxA * dxA + dzA * dzA) + 0.0001;
  const distB = Math.sqrt(dxB * dxB + dzB * dzB) + 0.0001;

  const waveA = Math.sin(distA * WAVE_FREQUENCY - time * 2.2) / (1 + distA * 0.08);
  const waveB = Math.sin(distB * WAVE_FREQUENCY - time * 2.2) / (1 + distB * 0.08);
  const sum = waveA + waveB;

  target.set(px, sum * AMPLITUDE, pz);

  const intensity = Math.min(Math.max((sum + 2) / 4, 0), 1);
  color.setHSL(0.52 + intensity * 0.18, 0.75, 0.25 + intensity * 0.45);
};
