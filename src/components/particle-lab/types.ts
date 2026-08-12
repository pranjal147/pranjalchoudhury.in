import type * as THREE from "three";

export type ParticleContext = {
  i: number;
  count: number;
  target: THREE.Vector3;
  color: THREE.Color;
  time: number;
};

export type SimulateFn = (ctx: ParticleContext) => void;
