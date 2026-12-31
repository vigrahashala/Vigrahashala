// The pale arch (prabhavali) that turns behind Krishna, and the dark stand below. Its canvas has the same
// place and size as Krishna's film, and 2 units here are the height of that canvas.
import {
  ACESFilmicToneMapping, AdditiveBlending, BufferAttribute, BufferGeometry, CylinderGeometry, ExtrudeGeometry, Group, InstancedMesh, Matrix4, Mesh,
  PerspectiveCamera, PointLight, Points, PointsMaterial, Quaternion, Scene, Shape, SphereGeometry, TorusGeometry, Vector3, WebGLRenderer,
} from 'three';
import { glowPicture, metal, studio } from './gold.js';

const Z = new Vector3(0, 0, 1);
const ease = (x) => 1 - (1 - Math.min(Math.max(x, 0), 1)) ** 4;

function leaf(w, h) {
  const s = new Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(w * 1.1, h * 0.12, w * 0.9, h * 0.6, 0, h);
  s.bezierCurveTo(-w * 0.9, h * 0.6, -w * 1.1, h * 0.12, 0, 0);
  return new ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.012, bevelSegments: 3, curveSegments: 12 });
}

export async function halo(canvas, still) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.debug.checkShaderErrors = false;
  const small = window.innerWidth < 820;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.5));
  renderer.toneMapping = ACESFilmicToneMapping; // light parts do not burn out
  renderer.toneMappingExposure = 0.8;
  const scene = new Scene();
  studio(renderer, scene, 0.42);
  const camera = new PerspectiveCamera(20, 1, 0.1, 30);
  camera.position.z = 1 / Math.tan(Math.PI / 18);

  // Light, matt champagne: it frames Krishna and does not compete with him.
  const gold = metal(0xcdb793, { metalness: 0.55, roughness: 0.55 });
  const pale = metal(0xe9dcc3, { metalness: 0.5, roughness: 0.5 });
  const gem = metal(0xb98a86, { metalness: 0.3, roughness: 0.5 });
  const arch = new Group();
  arch.position.set(0, 0.1, -0.35);
  const outer = new Group();
  const inner = new Group();
  arch.add(outer, inner);
  scene.add(arch);
  for (const [r, t, look, to] of [[0.76, 0.02, gold, outer], [0.70, 0.006, pale, outer], [0.6, 0.012, gold, inner], [0.565, 0.004, pale, inner]]) to.add(new Mesh(new TorusGeometry(r, t, 14, 160), look));

  // Leaves, beads and gems round the rings. They open one after another at the start.
  const sets = [
    { to: outer, shape: leaf(0.04, 0.13), look: gold, n: 48, r: 0.785 },
    { to: outer, shape: new SphereGeometry(0.015, 14, 10), look: pale, n: 72, r: 0.73 },
    { to: outer, shape: new SphereGeometry(0.02, 18, 12), look: gem, n: 12, r: 0.76, z: 0.022 },
    { to: inner, shape: leaf(0.034, 0.085), look: gold, n: 28, r: 0.605 },
  ].map((s) => { const mesh = new InstancedMesh(s.shape, s.look, s.n); mesh.frustumCulled = false; s.to.add(mesh); return { ...s, mesh }; });
  const m = new Matrix4();
  const q = new Quaternion();
  const p = new Vector3();
  const k = new Vector3();
  const open = (t) => sets.forEach(({ mesh, n, r, z = 0 }, j) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const from = Math.abs(((i / n + 0.5) % 1) - 0.5) * 1.1 + j * 0.12; // from the top round both sides
      p.set(Math.sin(a) * r, Math.cos(a) * r, z);
      m.compose(p, q.setFromAxisAngle(Z, -a), k.setScalar(Math.max(ease((t - 0.35 - from) / 0.9), 0.0001)));
      mesh.setMatrixAt(i, m);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  const stand = new Group();
  const lacquer = metal(0x140d0c, { metalness: 0.4, roughness: 0.42, envMapIntensity: 0.12 });
  for (const [r, y, h] of [[0.6, -0.045, 0.06], [0.7, -0.1, 0.05]]) {
    const step = new Mesh(new CylinderGeometry(r, r, h, 96), lacquer);
    step.position.y = y;
    const rim = new Mesh(new TorusGeometry(r, 0.006, 10, 128), pale);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = y + h / 2;
    stand.add(step, rim);
  }
  stand.position.set(0, -0.84, -0.1);
  stand.rotation.x = 0.1;
  scene.add(stand);

  const n = small ? 50 : 130;
  const at = new Float32Array(n * 3).map((_, i) => (Math.random() - 0.5) * [2.6, 2.2, 1.6][i % 3]);
  const place = new BufferAttribute(at, 3);
  const dust = new Points(new BufferGeometry().setAttribute('position', place), new PointsMaterial({ map: glowPicture(), color: 0xe9b663, size: 0.035, transparent: true, opacity: 0.65, blending: AdditiveBlending, depthWrite: false }));
  scene.add(dust);
  const lamp = new PointLight(0xfff0dc, 0.9, 6);
  const side = new PointLight(0xffd9cc, 0.5, 6);
  side.position.set(-1.4, -0.3, 0.9);
  scene.add(lamp, side);

  let x = 0; let y = 0; let tx = 0; let ty = 0;
  let raf = 0; let last = 0; let t = still ? 9 : 0;
  function draw(now) {
    const dt = Math.min((now - last) / 1000 || 0, 0.05);
    last = now;
    if (!still) t += dt;
    if (t < 4 || still) open(t);
    x += (tx - x) * Math.min(dt * 4, 1);
    y += (ty - y) * Math.min(dt * 4, 1);
    const grow = ease(t / 1.6);
    arch.scale.setScalar(0.7 + grow * 0.3);
    arch.rotation.set(y * 0.16 + Math.sin(t * 0.5) * 0.05, x * 0.34 + Math.sin(t * 0.37) * 0.16, (1 - grow) * -1.2);
    outer.rotation.z = t * 0.045;
    inner.rotation.z = -t * 0.08;
    stand.rotation.y = t * 0.1;
    lamp.position.set(Math.sin(t * 0.7) * 1.3, 0.5 + Math.cos(t * 0.5) * 0.6, 1);
    for (let i = 0; i < n; i++) { at[i * 3 + 1] += dt * (0.03 + (i % 7) * 0.008); if (at[i * 3 + 1] > 1.1) at[i * 3 + 1] = -1.1; }
    place.needsUpdate = true;
    renderer.render(scene, camera);
    if (!still) raf = requestAnimationFrame(draw);
  }
  const fit = () => {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    if (still) draw(0);
  };
  const size = new ResizeObserver(fit);
  const lean = (e) => { tx = (e.clientX / window.innerWidth) * 2 - 1; ty = (e.clientY / window.innerHeight) * 2 - 1; };
  open(t);
  await renderer.compileAsync(scene, camera);
  size.observe(canvas);
  if (!still) window.addEventListener('pointermove', lean, { passive: true });
  const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(draw); } });
  io.observe(canvas);
  return () => { io.disconnect(); size.disconnect(); cancelAnimationFrame(raf); window.removeEventListener('pointermove', lean); renderer.dispose(); };
}
