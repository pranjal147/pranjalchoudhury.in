import type * as THREE from "three";

export type ParticleContext = {
  i: number;
  count: number;
  target: THREE.Vector3;
  color: THREE.Color;
  time: number;
  THREE: typeof THREE;
  addControl: (id: string, label: string, min: number, max: number, initial: number) => number;
  setInfo: (title: string, description: string) => void;
  annotate: (id: string, position: THREE.Vector3, label: string) => void;
};

export type SimulateFn = (ctx: ParticleContext) => void;

export type SimulationDef = {
  id: string;
  name: string;
  simulate: SimulateFn;
};
