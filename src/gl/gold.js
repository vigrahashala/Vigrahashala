// Shared by the two three.js scenes: a studio for metal to reflect, a soft round glow, and the gold itself.
import { CanvasTexture, MeshStandardMaterial, PMREMGenerator } from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function studio(renderer, scene, strength) {
  const maker = new PMREMGenerator(renderer);
  scene.environment = maker.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environmentIntensity = strength;
  maker.dispose();
}

export const metal = (color, more) => new MeshStandardMaterial({ color, metalness: 1, roughness: 0.26, ...more });

export function glowPicture() {
  const c = Object.assign(document.createElement('canvas'), { width: 64, height: 64 });
  const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, '#fff');
  g.addColorStop(0.25, 'rgba(255,255,255,.55)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  return new CanvasTexture(c);
}
