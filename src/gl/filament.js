// Behind the making process: as the page scrolls, a peacock feather draws a flowing gold S round the steps. Two fine
// threads wind round the line, sparks of light run along it, and spools of filament turn in the dark behind.
// One unit is one pixel of the page, so the line stays exactly where the steps are.
import {
  AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color, CubicBezierCurve3, Curve, CylinderGeometry,
  DirectionalLight, DoubleSide, Fog, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera, PlaneGeometry, PointLight,
  Points, PointsMaterial, Scene, Sprite, SpriteMaterial, SRGBColorSpace, TorusGeometry, TubeGeometry, Vector3, WebGLRenderer,
} from 'three';
import { glowPicture, metal, studio } from './gold.js';

const GOLD = 0xc08d3a;
const RED = 0xb90023;
const clamp = (x, lo, hi) => Math.min(Math.max(x, lo), hi);

function spool(colour) {
  const g = new Group();
  const dark = metal(0x2c2320, { metalness: 0.6, roughness: 0.45 });
  const wound = metal(colour, { metalness: 0.5, roughness: 0.4 });
  for (const z of [-0.36, 0.36]) {
    const rim = new Mesh(new TorusGeometry(1, 0.07, 10, 48), dark);
    rim.position.z = z;
    g.add(rim);
    for (let i = 0; i < 5; i++) {
      const spoke = new Mesh(new BoxGeometry(0.16, 1, 0.06), dark);
      spoke.rotation.z = (i / 5) * Math.PI * 2;
      spoke.position.set(-Math.sin(spoke.rotation.z) * 0.5, Math.cos(spoke.rotation.z) * 0.5, z);
      g.add(spoke);
    }
  }
  for (let i = 0; i < 7; i++) {
    const turn = new Mesh(new TorusGeometry(0.72, 0.075, 8, 48), wound);
    turn.position.z = -0.27 + i * 0.09;
    g.add(turn);
  }
  return g;
}

// The picture of a peacock feather: fine barbs along a pale quill, and the eye near the top.
function plume() {
  const c = Object.assign(document.createElement('canvas'), { width: 384, height: 1024 });
  const x = c.getContext('2d');
  const mid = 192;
  const eye = 215;
  x.lineCap = 'round';
  const greens = ['#0f5a45', '#1c7a55', '#2f9a5c', '#7aa03a', '#b08a34', '#14695f'];
  for (let i = 0; i < 520; i++) {
    const k = i / 520; // 0 at the bottom, 1 at the top
    const y = 930 - k * 700;
    const long = (24 + 135 * Math.sin(Math.min(k * 1.25 + 0.1, 1) * Math.PI * 0.5) ** 1.6) * (0.86 + Math.random() * 0.2);
    for (const side of [-1, 1]) {
      x.strokeStyle = greens[Math.floor(Math.random() * greens.length)];
      x.globalAlpha = 0.55 + k * 0.4;
      x.lineWidth = 1.5 + Math.random() * 1.2;
      x.beginPath();
      x.moveTo(mid, y);
      x.quadraticCurveTo(mid + side * long * 0.55, y - 14 - k * 20, mid + side * long, y - 60 - k * 70);
      x.stroke();
    }
  }
  for (let i = 0; i < 240; i++) { // the round fan at the top
    const a = -Math.PI * (0.02 + 0.96 * (i / 239));
    const r = 158 + Math.random() * 30;
    x.strokeStyle = greens[Math.floor(Math.random() * greens.length)];
    x.globalAlpha = 0.85;
    x.lineWidth = 2;
    x.beginPath();
    x.moveTo(mid, eye + 60);
    x.lineTo(mid + Math.cos(a) * r, eye + 10 + Math.sin(a) * r * 1.08);
    x.stroke();
  }
  x.globalAlpha = 1;
  for (const [rx, ry, dy, inner, outer] of [[104, 128, 0, '#a8b84a', '#3f7a3a'], [88, 108, 5, '#d9a441', '#8a5a1e'], [64, 78, 14, '#35c3c0', '#0e7f94'], [40, 48, 22, '#2338a8', '#0c1450']]) {
    const g = x.createRadialGradient(mid, eye + dy, 4, mid, eye + dy, ry);
    g.addColorStop(0, inner);
    g.addColorStop(1, outer);
    x.fillStyle = g;
    x.beginPath();
    x.ellipse(mid, eye + dy, rx, ry, 0, 0, Math.PI * 2);
    x.fill();
  }
  x.lineWidth = 1; // fine lines over the eye, so it looks woven and not painted
  for (let i = 0; i < 150; i++) {
    const a = (i / 150) * Math.PI * 2;
    x.strokeStyle = i % 2 ? 'rgba(255,240,190,.16)' : 'rgba(0,20,20,.2)';
    x.beginPath();
    x.moveTo(mid + Math.cos(a) * 14, eye + 22 + Math.sin(a) * 18);
    x.lineTo(mid + Math.cos(a) * 104, eye + Math.sin(a) * 128);
    x.stroke();
  }
  const quill = x.createLinearGradient(0, 300, 0, 1024);
  quill.addColorStop(0, 'rgba(240,215,160,0)');
  quill.addColorStop(0.15, '#e2c48a');
  quill.addColorStop(1, '#fff1d2');
  x.fillStyle = quill;
  x.beginPath();
  x.moveTo(mid - 1, 300); x.lineTo(mid + 1, 300); x.lineTo(mid + 5, 1024); x.lineTo(mid - 5, 1024);
  x.fill();
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// A peacock feather used as a quill, with a gold nib. Its point is at 0, and it stands up from there.
// bend(x, z) curves it, most at the top.
function feather() {
  const g = new Group();
  const [wide, tall, from] = [92, 245, 20];
  const shape = new PlaneGeometry(wide, tall, 8, 28);
  const at = shape.attributes.position;
  const rest = at.array.slice();
  const picture = plume();
  const vane = new Mesh(shape, new MeshStandardMaterial({ map: picture, emissiveMap: picture, emissive: 0xffffff, emissiveIntensity: 0.22, metalness: 0.35, roughness: 0.42, transparent: true, alphaTest: 0.08, side: DoubleSide, depthWrite: false }));
  vane.frustumCulled = false;
  const brass = metal(0xd9a448, { roughness: 0.16 });
  const nib = new Mesh(new CylinderGeometry(3.6, 0.4, 24, 20), brass);
  nib.position.y = 12;
  const collar = new Mesh(new TorusGeometry(3.7, 1.1, 10, 28), brass);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 24;
  g.add(vane, nib, collar);
  const bend = (bx, bz) => {
    for (let i = 0; i < at.count; i++) {
      const x = rest[i * 3];
      const h = rest[i * 3 + 1] / tall + 0.5; // 0 at the nib, 1 at the top
      at.setXYZ(i, x + bx * h * h, from + h * tall - (bx * bx * h * h) / tall / 2, bz * h * h - ((x / wide) ** 2) * 34);
    }
    at.needsUpdate = true;
  };
  bend(0, 0);
  return { g, bend };
}

// A thread winding round the main line. spots: places along the line at even distances.
class Thread extends Curve {
  constructor(spots, turns, radius, start) { super(); Object.assign(this, { spots, turns, radius, start }); }
  getUtoTmapping(u) { return u; }
  getPoint(t, out = new Vector3()) {
    const { spots, turns, radius, start } = this;
    const f = clamp(t, 0, 1) * (spots.length - 1);
    const i = Math.min(Math.floor(f), spots.length - 2);
    const [a, b] = [spots[i], spots[i + 1]];
    const long = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const angle = start + t * turns * Math.PI * 2;
    const across = Math.cos(angle) * radius;
    out.lerpVectors(a, b, f - i);
    out.x += (-(b.y - a.y) / long) * across;
    out.y += ((b.x - a.x) / long) * across;
    out.z += Math.sin(angle) * radius;
    return out;
  }
}

// section: the whole process section. canvas: stays on screen inside it. rows: the steps, in order.
export function filament(section, canvas, rows, still) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  const small = window.innerWidth < 820;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.5));
  renderer.debug.checkShaderErrors = false; // checking makes the page wait for the graphics card
  const scene = new Scene();
  scene.fog = new Fog(new Color(0x0c0909), 900, 3600);
  studio(renderer, scene, 0.5);
  const camera = new PerspectiveCamera(40, 1, 10, 6000);
  const key = new DirectionalLight(0xfff0dc, 1.6);
  key.position.set(-400, 700, 600);
  const rim = new DirectionalLight(0xff2a4a, 1.3);
  rim.position.set(600, -200, -200);
  const glow = new PointLight(0xffb866, 90000, 600, 2);
  scene.add(key, rim, glow);

  const looks = [
    { look: metal(GOLD, { roughness: 0.2, emissive: 0x2a1804 }), sides: 10 },
    { look: metal(0xf0cf8e, { roughness: 0.15, emissive: 0x3a2810 }), sides: 5 },
    { look: metal(RED, { metalness: 0.6, roughness: 0.25, emissive: 0x3a000c }), sides: 5 },
  ];
  const ghost = new MeshBasicMaterial({ color: 0x6b4d22, transparent: true, opacity: 0.3 });
  const soft = glowPicture();
  const light = (color, size) => { const s = new Sprite(new SpriteMaterial({ map: soft, color, transparent: true, blending: AdditiveBlending, depthWrite: false })); s.scale.setScalar(size); scene.add(s); return s; };
  const big = small ? 0.5 : 1;
  const head = new Group();
  const pen = feather();
  head.add(pen.g);
  head.scale.setScalar(big);
  head.rotation.x = 0.24;
  const point = light(0xffc878, 90 * big);
  const runners = Array.from({ length: still ? 0 : 6 }, () => light(0xffd9a0, 46 * big));
  scene.add(head);

  // Gold dust that falls from the point while it draws.
  const M = still ? 0 : small ? 40 : 110;
  const bits = Array.from({ length: M }, () => ({ life: 0, vx: 0, vy: 0, vz: 0 }));
  const bitAt = new BufferAttribute(new Float32Array(M * 3), 3);
  const bitLook = new BufferAttribute(new Float32Array(M * 3), 3);
  const shed = new Points(new BufferGeometry().setAttribute('position', bitAt).setAttribute('color', bitLook),
    new PointsMaterial({ map: soft, size: 11 * big, vertexColors: true, transparent: true, blending: AdditiveBlending, depthWrite: false }));
  shed.frustumCulled = false;
  scene.add(shed);

  let lines = []; let spots = [new Vector3()]; let edge = 1; let dust;
  const spools = [];
  let W = 0; let H = 0; let total = 1; let dist = 1; let long = 1;

  function layout() {
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    total = section.offsetHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    dist = H / 2 / Math.tan((camera.fov * Math.PI) / 360);
    camera.updateProjectionMatrix();
    scene.fog.near = dist * 0.95;
    scene.fog.far = dist * 3.6;

    // The S: down the outside of each step, then one wide, soft bend to the other side that swings towards the viewer.
    edge = Math.min(W / 2 - (small ? 15 : 66), 700);
    const top = section.getBoundingClientRect().top;
    const boxes = rows.map((row) => { const b = row.getBoundingClientRect(); return [top - b.top, top - b.bottom]; }); // y goes up in 3D
    const swing = small ? 30 : 110;
    const V = (x, y, z = 0) => new Vector3(x, y, z);
    const pts = [];
    const bend = (a, b, c, d) => pts.push(...new CubicBezierCurve3(a, b, c, d).getPoints(26).slice(0, -1));
    const side = (i) => (i % 2 ? -edge : edge);
    const enter = ([y0, y1]) => y0 - (y0 - y1) * 0.2;
    const leave = ([y0, y1]) => y1 + (y0 - y1) * 0.2;
    const first = enter(boxes[0]);
    bend(V(0, boxes[0][0] + 62), V(edge * 0.6, boxes[0][0] + 100, swing * 0.4), V(edge, first + 190, swing / 2), V(edge, first));
    boxes.forEach((b, i) => {
      const [x, y0, y1] = [side(i), enter(b), leave(b)];
      pts.push(V(x, y0), V(x * 1.012, (y0 + y1) / 2, small ? 0 : 24));
      if (boxes[i + 1]) {
        const y2 = enter(boxes[i + 1]);
        const pull = (y1 - y2) * 0.66;
        bend(V(x, y1), V(x, y1 - pull, swing * 1.3), V(-x, y2 + pull, swing * 1.3), V(-x, y2));
      } else bend(V(x, y1), V(x, y1 - 190, swing), V(x * 0.4, b[1] - 90, swing), V(0, b[1] - 110));
    });
    const curve = new CatmullRomCurve3(pts, false, 'centripetal');
    curve.arcLengthDivisions = 1600;
    long = curve.getLength();
    const parts = rows.length * 170;
    spots = curve.getSpacedPoints(parts);
    lines.forEach((l) => { scene.remove(l); l.geometry.dispose(); });
    const straight = new Thread(spots, 0, 0, 0);
    const turns = long / (small ? 90 : 190);
    const around = small ? 6.5 : 13;
    lines = [
      new Mesh(new TubeGeometry(straight, parts, small ? 2.6 : 4.6, looks[0].sides), looks[0].look),
      new Mesh(new TubeGeometry(new Thread(spots, turns, around, 0), parts * 2, small ? 0.9 : 1.5, looks[1].sides), looks[1].look),
      new Mesh(new TubeGeometry(new Thread(spots, turns, around, Math.PI), parts * 2, small ? 0.9 : 1.5, looks[2].sides), looks[2].look),
      new Mesh(new TubeGeometry(straight, parts, 0.9, 4), ghost),
    ];
    lines.forEach((l) => { l.frustumCulled = false; });
    scene.add(...lines);

    spools.forEach((s) => scene.remove(s.g));
    spools.length = 0;
    const count = small ? 6 : 12;
    for (let i = 0; i < count; i++) {
      const r = (n) => { const x = Math.sin((i + 1) * 12.9898 * n) * 43758.5453; return x - Math.floor(x); };
      const g = spool([GOLD, RED, 0xd8cdbd][i % 3]);
      const z = -500 - r(1) * 1300;
      const wide = (W / 2) * (1 + -z / dist);
      g.scale.setScalar(70 + r(2) * 100);
      g.position.set((i % 2 ? -1 : 1) * wide * (0.35 + r(3) * 0.6), -((i + 0.5) / count) * total, z);
      g.rotation.set(r(4) * 6, r(5) * 6, 0);
      scene.add(g);
      spools.push({ g, a: 0.08 + r(6) * 0.22, y: g.position.y });
    }
    if (dust) { scene.remove(dust); dust.geometry.dispose(); }
    const n = small ? 200 : 600;
    const at = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) at.set([(Math.random() - 0.5) * W * 1.8, -Math.random() * total, 160 - Math.random() * 1100], i * 3);
    dust = new Points(new BufferGeometry().setAttribute('position', new BufferAttribute(at, 3)),
      new PointsMaterial({ map: soft, color: 0xe5b566, size: 9, transparent: true, opacity: 0.45, blending: AdditiveBlending, depthWrite: false }));
    scene.add(dust);
  }

  // Place and direction on the line, u from 0 to 1.
  const spot = (u, out) => { const f = clamp(u, 0, 1) * (spots.length - 1); const i = Math.min(Math.floor(f), spots.length - 2); return out.lerpVectors(spots[i], spots[i + 1], f - i); };
  const here = new Vector3(); const ahead = new Vector3();
  let u = -1; let speed = 0; let lift = 1; let turn = 0; let sweep = 0; let raf = 0; let last = 0; let next = 0;

  function draw(now) {
    const dt = clamp((now - last) / 1000, 0, 0.05);
    last = now;
    const top = section.getBoundingClientRect().top;
    const seen = canvas.getBoundingClientRect().top - top; // how far down the section the canvas is
    camera.position.set(0, -(seen + H / 2), dist);

    // Where the feather should be: near 62% of the screen, but it takes the long way across at an even pace.
    const y = -(seen + H * 0.62);
    let lo = 0; let hi = spots.length - 1;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (spots[mid].y < y) hi = mid; else lo = mid + 1; }
    const even = clamp((spots[0].y - y) / (spots[0].y - spots.at(-1).y), 0, 1);
    const want = still ? 1 : (lo / (spots.length - 1)) * 0.68 + even * 0.32;
    if (u < 0 || still) u = want;
    // A soft spring: it speeds up and slows down like a hand, whatever the frame rate.
    speed += ((want - u) * 46 - speed * 12.5) * dt;
    u = clamp(u + speed * dt, 0, 1);
    const pace = speed * long; // pixels a second

    lines.slice(0, 3).forEach((l, i) => { const { index } = l.geometry; const per = looks[i].sides * 6; l.geometry.setDrawRange(0, Math.floor((index.count / per) * clamp(u - (i ? 14 / long : 0), 0, 1)) * per); });
    spot(u, here);
    spot(u + 6 / long, ahead).sub(here).normalize();
    const drawing = clamp(Math.abs(pace) / 140, 0, 1);
    lift += ((1 - drawing) - lift) * Math.min(dt * 5, 1); // it lifts off the line when the page rests
    const t = still ? 0 : now / 1000;
    head.visible = !still && u > 0.001 && u < 0.999;
    // It lies back from where it goes, low enough to pass between the steps. At the sides it stands up, so it stays on the screen.
    const lean = ahead.x * 1.16 * Math.max(0, 1 - (here.x / edge) ** 4) + clamp(pace / 9000, -0.14, 0.14) * Math.sign(ahead.x || 1) + Math.sin(t * 1.4) * 0.035 * lift;
    turn += (lean - turn) * Math.min(dt * 7, 1);
    head.rotation.z = turn;
    // The top follows late and flutters, and the feather turns a little to show its shine.
    const drag = clamp(-ahead.x * pace / 26, -70, 70);
    sweep += (drag - sweep) * Math.min(dt * 5, 1);
    pen.bend(sweep - (here.x / edge) ** 5 * 24 + Math.sin(t * 1.7) * 9 + Math.sin(t * 9) * 2.2 * drawing, 16 + Math.sin(t * 1.2) * 12);
    pen.g.rotation.y = Math.sin(t * 0.9) * 0.42 + clamp(pace / 5000, -0.3, 0.3);
    const up = (12 + Math.sin(t * 2.1) * 5) * lift * big;
    const shake = Math.sin(t * 34) * 1.6 * drawing;
    head.position.set(here.x - Math.sin(turn) * up - ahead.y * shake, here.y + Math.cos(turn) * up + ahead.x * shake, here.z + 6);
    point.position.set(here.x, here.y, here.z + 14);
    point.material.opacity = head.visible ? 0.35 + drawing * 0.6 : 0;
    glow.position.set(here.x, here.y - 20, here.z + 90);
    glow.intensity = head.visible ? 60000 + drawing * 90000 : 0;

    runners.forEach((s, i) => { // light running along what is drawn, on the part that is on the screen
      const f = (t * 0.16 + i / runners.length) % 1;
      const at = u - (1 - f) * Math.min(u, 3200 / long);
      spot(at, s.position);
      s.position.z += 12;
      s.material.opacity = Math.sin(f * Math.PI) * 0.8;
    });
    for (let i = 0; i < M; i++) {
      const b = bits[i];
      if (b.life <= 0 && i === next && drawing > 0.15 && head.visible) {
        Object.assign(b, { life: 1, vx: (Math.random() - 0.5) * 120 - ahead.x * 60, vy: Math.random() * 90, vz: Math.random() * 60 });
        bitAt.setXYZ(i, here.x, here.y, here.z + 8);
      }
      if (b.life > 0) {
        b.life -= dt * 0.8;
        b.vy -= 260 * dt;
        bitAt.setXYZ(i, bitAt.getX(i) + b.vx * dt, bitAt.getY(i) + b.vy * dt, bitAt.getZ(i) + b.vz * dt);
      }
      const l = Math.max(b.life, 0);
      bitLook.setXYZ(i, l, l * 0.7, l * 0.32);
    }
    if (M) { next = (next + 1) % M; bitAt.needsUpdate = true; bitLook.needsUpdate = true; }

    // Things further back move more slowly than the page, which gives the depth.
    spools.forEach(({ g, a, y: rest }, i) => { g.rotation.y = i + t * a; g.rotation.z = i * 2 + t * a * 0.7; g.position.y = rest + (still ? 0 : Math.sin(t * 0.4 + i) * 24); });
    dust.position.y = (t * 7) % 60;
    renderer.render(scene, camera);
    if (!still) raf = requestAnimationFrame(draw);
  }
  layout();
  const resize = new ResizeObserver(() => { if (canvas.clientWidth === W && canvas.clientHeight === H && section.offsetHeight === total) return; layout(); if (still) draw(0); });
  resize.observe(section);
  const paintStill = () => draw(0);
  if (still) window.addEventListener('scroll', paintStill, { passive: true });
  const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(draw); } });
  let ended = false;
  renderer.compileAsync(scene, camera).then(() => { if (!ended) io.observe(section); });
  return () => { ended = true; io.disconnect(); resize.disconnect(); cancelAnimationFrame(raf); window.removeEventListener('scroll', paintStill); renderer.dispose(); };
}
