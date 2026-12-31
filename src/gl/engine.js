// One WebGL engine for the whole site. It draws a real 3D statue of Chhatrapati Shivaji that was rebuilt from
// our own turning video (public/videos/turn-shivaji.mp4): shivaji.bin is the shape, and shivaji-0..4.webp hold
// 40 views of the statue that are wrapped back onto it, so it stays true to the sculpt from every side.
//
// Each 3D picture on a page is an ordinary <canvas>. The engine draws them one after another and copies the
// result across, so there is one graphics context and one statue in memory however many pictures there are.

const FILES = '/images/3d/shivaji';
const SHEETS = 5;
const COLS = 4;
const VIEWS = 40;
const TAU = Math.PI * 2;
export const FLOOR = -0.83; // where the hooves stand

// Colour of each finish from its darkest shadow to its brightest shine: [brightness, r, g, b]
export const FINISHES = {
  bronze: [[0, 10, 5, 2], [40, 58, 40, 26], [80, 112, 82, 56], [120, 172, 130, 90], [165, 214, 184, 148], [255, 255, 250, 238]],
  gold: [[0, 34, 17, 3], [40, 134, 88, 22], [80, 206, 150, 48], [120, 246, 202, 98], [165, 255, 233, 164], [255, 255, 253, 240]],
  patina: [[0, 5, 20, 19], [40, 20, 84, 77], [80, 54, 150, 134], [120, 134, 200, 168], [165, 236, 210, 134], [255, 255, 248, 214]],
  white: [[0, 78, 73, 68], [40, 154, 148, 141], [80, 210, 205, 199], [120, 236, 233, 229], [165, 249, 248, 245], [255, 255, 255, 255]],
  clay: [[0, 44, 46, 52], [40, 108, 112, 120], [80, 162, 167, 175], [120, 202, 207, 214], [165, 230, 233, 238], [255, 255, 255, 255]],
};
const NAMES = Object.keys(FINISHES);
const row = (name) => (NAMES.indexOf(name) + 0.5) / NAMES.length;

// Shared by every shader: the camera, and how to read the filmed views.
const COMMON = `#version 300 es
precision highp float; precision highp sampler2DArray;
#define TAU 6.2831853
#define VIEWS ${VIEWS}.
uniform sampler2DArray uViews; uniform vec4 uCrop; uniform vec3 uShot;
uniform vec4 uCam;  // tilt, distance, zoom, height it looks at
uniform vec4 uLens; // width/height, shift right, shift up, unused
uniform float uYaw, uReady;
vec3 turn(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s); }
vec3 tilt(vec3 p) { float c = cos(uCam.x), s = sin(uCam.x); return vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c); }
vec4 project(vec3 w) {
  vec3 v = tilt(vec3(w.x, w.y - uCam.w, w.z)); float d = uCam.y - v.z;
  return vec4(v.x * uCam.z / uLens.x + uLens.y * d, v.y * uCam.z + uLens.z * d, d * 1.0067 - .4013, d);
}
vec2 view(vec3 p, float i) { // what the film camera saw at this point of the statue, in view number i
  vec3 w = turn(p, i / VIEWS * TAU); float s = sin(uShot.x), c = cos(uShot.x), d = 1. / (1. - uShot.y * (w.y * s + w.z * c));
  vec2 uv = vec2(w.x * d + uShot.z, (w.z * s - w.y * c) * d) * .5 + .5;
  return textureLod(uViews, vec3((uv - uCrop.xy) / (uCrop.zw - uCrop.xy), mod(i, VIEWS)), 0.).ra;
}
vec2 skin(vec3 p) { float x = uYaw / TAU * VIEWS, i = floor(x); return mix(view(p, i), view(p, i + 1.), x - i); }
`;

const STATUE_V = `${COMMON}
in vec3 aPos; in vec3 aNor; in vec4 aPart; in vec2 aSpan; // part: centre and number; span: its lowest and highest point
uniform float uApart, uMirror; uniform vec3 uAt;
out vec3 vP, vN, vW; out vec2 vCut; flat out float vId;
void main() {
  vec3 p = aPos + (aPart.xyz - vec3(0., .02, .05)) * vec3(1.5, .62, .8) * uApart;
  vec3 w = turn(p, uYaw); if (uMirror > 0.) w.y = 2. * ${FLOOR} - w.y;
  vP = aPos; vN = tilt(turn(aNor, uYaw)); vW = w; vId = aPart.w; vCut = vec2(aPos.y, (aPos.y - aSpan.x) / (aSpan.y - aSpan.x));
  gl_Position = project(w + uAt);
}`;
const STATUE_F = `${COMMON}
in vec3 vP, vN, vW; in vec2 vCut; flat in float vId; out vec4 o;
uniform sampler2D uRamp; uniform vec4 uFinish; // finish below the line, finish above it, height of the line, glow of the line
uniform vec4 uPrint; // printed up to this height, up to this share of each part, glow, layer lines
uniform vec4 uLight; // direction and strength
uniform float uMirror, uTint, uFade, uSee; uniform vec3 uTints[6];
void main() {
  if (vCut.x > uPrint.x || vCut.y > uPrint.y) discard;
  float edge = max(smoothstep(.03, 0., uPrint.x - vCut.x), smoothstep(.12, 0., uPrint.y - vCut.y) * step(uPrint.y, 1.)) * uPrint.z;
  vec3 hot = vec3(1., .86, .5);
  vec3 col; float a = 1.;
  if (gl_FrontFacing == (uMirror > 0.)) { // the inside of a hollow part
    col = mix(vec3(.13, .1, .07), hot, edge * .9);
  } else {
    vec2 s = skin(vP); a = smoothstep(.35, .65, s.y); if (a < .1) discard;
    float L = s.x / max(s.y, .01);
    float line = uFinish.z; col = mix(texture(uRamp, vec2(L, uFinish.x)).rgb, texture(uRamp, vec2(L, uFinish.y)).rgb, step(line, vP.y));
    if (uTint > 0.) col = mix(col, uTints[int(mod(vId, 6.))] * (.35 + 1.5 * L), uTint);
    vec3 n = normalize(vN), l = normalize(uLight.xyz);
    float rim = pow(1. - max(n.z, 0.), 2.2) * max(dot(n, l), 0.), spec = pow(max(reflect(-l, n).z, 0.), 18.);
    col += vec3(1., .8, .45) * (rim * .9 + spec * .28 * (L + .25)) * uLight.w;
    col *= 1. - uPrint.w * .22 * step(.5, fract(vP.y * 90.));
    col += hot * smoothstep(.05, 0., abs(vP.y - line)) * uFinish.w;
    col = mix(col, hot, edge);
  }
  if (uMirror > 0.) a *= uMirror * max(0., 1. - (${FLOOR} - vW.y) * 1.5);
  a *= uFade;
  o = vec4(col * a, a);
}`;

// Points and lines: the scan, the dust, the wire model
const DOTS_V = `${COMMON}
in vec3 aPos; in vec3 aNor; in vec3 aRnd;
uniform vec4 uFly; // gathered 0..1, blown away 0..1, time, dot size
uniform vec3 uAt; uniform float uShade;
out vec4 vC;
void main() {
  float k = smoothstep(aRnd.x * .55, aRnd.x * .55 + .45, uFly.x), q = 1. - k;
  vec3 p = turn(aPos, uYaw + q * (2.5 + 3. * aRnd.y));
  p.xz *= 1. + q * (1.2 + 1.6 * aRnd.z); p.y = mix(${FLOOR} + aRnd.z * .25, p.y, k * k * (3. - 2. * k));
  float b = smoothstep(aRnd.x * .5, aRnd.x * .5 + .5, uFly.y);
  p += b * vec3(sin(uFly.z + aRnd.y * 9.) * .5 + (aRnd.z - .5) * 1.4, 1.1 + aRnd.y * 1.5, (aRnd.x - .5) * 1.6);
  gl_Position = project(p + uAt);
  float L = uReady > 0. ? skin(aPos).x : max(dot(tilt(turn(aNor, uYaw)), normalize(vec3(-.4, .6, .7))), 0.) * .5 + .1;
  float twinkle = .75 + .25 * sin(uFly.z * 3. + aRnd.y * 40.);
  vC = vec4(mix(vec3(.85, .6, .24), vec3(1., .93, .74), L * 1.6) * (.25 + 1.7 * L) * twinkle, 1.) * mix(1., .75, q) * (1. - b) * uShade;
  gl_PointSize = uFly.w * (.6 + .8 * aRnd.z) * (1. + q * .8) / gl_Position.w;
}`;
const DUST_V = `${COMMON}
in vec3 aRnd; uniform vec4 uFly; out vec4 vC;
void main() {
  vec3 r = aRnd; float t = uFly.z * (.02 + .03 * r.x);
  vec3 p = vec3((r.x - .5) * 6., fract(r.y + t) * 2.6 - 1.2, (r.z - .5) * 5. + 1.); p.x += sin(uFly.z * .3 + r.y * 20.) * .12;
  gl_Position = project(p); float d = gl_Position.w;
  vC = vec4(1., .78, .4, 1.) * (.1 + .35 * r.y) * smoothstep(0., .15, fract(r.y + t)) * smoothstep(1., .8, fract(r.y + t)) * uFly.x;
  gl_PointSize = uFly.w * (1. + 3. * r.x * r.x) / max(d - 1.2, .5);
}`;
const DOTS_F = `#version 300 es
precision highp float; in vec4 vC; out vec4 o; uniform float uRound, uInk;
void main() { float a = uRound > 0. ? smoothstep(.5, .12, length(gl_PointCoord - .5)) : 1.; o = vec4(vC.rgb * a, 0.);
  if (uInk > 0.) { float k = clamp(max(vC.r, vC.g) * a * 1.5, 0., 1.); o = vec4(mix(vec3(.7, .01, .15), vec3(.62, .4, .12), clamp(vC.g * 1.4, 0., 1.)) * k, k); } }`; // on a light page the dots are ink, not light

// The turntable: a flat gold ring on the floor with a tick for every 6 degrees
const RING_V = `${COMMON}
in vec2 aXY; out vec2 vXY; uniform vec3 uAt;
void main() { vXY = aXY * 1.35; gl_Position = project(vec3(vXY.x, ${FLOOR} - .004, vXY.y) + uAt); }`;
const RING_F = `${COMMON}
in vec2 vXY; out vec4 o; uniform float uGlow, uDark, uInk;
void main() {
  float r = length(vXY), a = (atan(vXY.x, vXY.y) - uYaw) / TAU, w = fwidth(r) * 1.2;
  float ring = smoothstep(w, 0., abs(r - 1.02)) + .55 * smoothstep(w, 0., abs(r - 1.2));
  float n = floor(a * 60. + .5), far = abs(a * 60. - n) / 60. * TAU * r / max(w, .0045); // how far from the nearest tick
  float tick = smoothstep(1., .3, far) * step(1.05, r) * step(r, mod(n, 5.) == 0. ? 1.17 : 1.1);
  float pool = smoothstep(1.35, 0., r), light = ring * .8 + tick * .7;
  o = vec4(vec3(.85, .69, .33) * (light + pool * pool * .22) * uGlow, uDark * pool * pool);
  if (uInk > 0.) { float k = clamp(light * uGlow, 0., 1.), sh = uDark * pool * pool * .5; o = vec4(mix(vec3(.2, .08, .05) * sh, vec3(.75, .54, .23), k), max(k, sh)); }
}`;

// A thousand statues: each one is a flat card that always shows the view you would really see from where you stand
const ARMY_V = `${COMMON}
in vec2 aXY; in vec4 aMan; // place, order, random
uniform vec4 uArmy; // how many stand, time, size, turn
out vec3 vUV; out float vFog, vIn;
void main() {
  float on = clamp(uArmy.x - aMan.z, 0., 1.), rise = 1. - pow(1. - on, 3.);
  vec3 at = vec3(aMan.x, 0., aMan.y); vec3 eye = vec3(0., 0., uCam.y);
  float a = uArmy.w + atan(at.x, eye.z - at.z) + (aMan.w - .5) * .12;
  float i = floor(a / TAU * VIEWS + .5);
  vec2 uv = mix(uCrop.xy, uCrop.zw, vec2(aXY.x * .5 + .5, .5 - aXY.y * .5)); vec2 e = vec2(uv.x * 2. - 1., 1. - uv.y * 2.) * uArmy.z;
  e.y -= ${FLOOR} * uArmy.z; vec4 c = project(vec3(at.x + e.x, ${FLOOR} + e.y * rise + (1. - rise) * .4, at.z));
  gl_Position = on > 0. ? c : vec4(2., 2., 2., 1.);
  vUV = vec3(aXY.x * .5 + .5, .5 - aXY.y * .5, mod(i, VIEWS)); vFog = clamp((c.w - uCam.y) / 26., 0., 1.); vIn = 1. - rise;
}`;
const ARMY_F = `${COMMON}
in vec3 vUV; in float vFog, vIn; out vec4 o; uniform sampler2D uRamp; uniform vec3 uFog; uniform float uSkin;
void main() {
  vec2 s = texture(uViews, vUV).ra; if (s.y < .04) discard;
  vec3 c = texture(uRamp, vec2(s.x / max(s.y, .01), uSkin)).rgb; c = mix(c, uFog, pow(vFog, .7) * .94) + vec3(1., .85, .5) * vIn;
  o = vec4(c * s.y, s.y);
}`;

const lerpRamp = (stops, x) => {
  const i = Math.max(1, stops.findIndex((s) => s[0] >= x));
  const [a, b] = [stops[i - 1], stops[i]];
  const t = (x - a[0]) / (b[0] - a[0]);
  return [1, 2, 3].map((k) => a[k] + (b[k] - a[k]) * t);
};

// Reads shivaji.bin and prepares what the graphics card needs.
function readShape(buffer) {
  const h = new Float32Array(buffer, 0, 16);
  const [nv, nt] = h;
  const lo = h.slice(2, 5);
  const hi = h.slice(5, 8);
  const q = new Uint16Array(buffer, 64, nv * 3);
  const idx = new Uint16Array(buffer, 64 + nv * 6, nt * 3);
  const pos = new Float32Array(nv * 3).map((_, i) => lo[i % 3] + (q[i] / 65535) * (hi[i % 3] - lo[i % 3]));
  const nor = new Float32Array(nv * 3);
  const area = new Float32Array(nt);
  for (let t = 0; t < nt; t++) {
    const [a, b, c] = [idx[t * 3] * 3, idx[t * 3 + 1] * 3, idx[t * 3 + 2] * 3];
    const [ux, uy, uz] = [pos[b] - pos[a], pos[b + 1] - pos[a + 1], pos[b + 2] - pos[a + 2]];
    const [vx, vy, vz] = [pos[c] - pos[a], pos[c + 1] - pos[a + 1], pos[c + 2] - pos[a + 2]];
    const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    area[t] = Math.hypot(...n);
    for (const k of [a, b, c]) for (let j = 0; j < 3; j++) nor[k + j] += n[j];
  }
  for (let i = 0; i < nor.length; i += 3) {
    const l = Math.hypot(nor[i], nor[i + 1], nor[i + 2]) || 1;
    for (let j = 0; j < 3; j++) nor[i + j] /= l;
  }

  // Printer-size parts: every triangle belongs to the block its middle falls in.
  const cut = [2, 5, 4];
  const block = (t) => cut.reduce((id, n, j) => {
    const mid = (pos[idx[t * 3] * 3 + j] + pos[idx[t * 3 + 1] * 3 + j] + pos[idx[t * 3 + 2] * 3 + j]) / 3;
    return id * n + Math.min(n - 1, Math.floor(((mid - lo[j]) / (hi[j] - lo[j])) * n));
  }, 0);
  const parts = new Map();
  const own = new Uint16Array(nt);
  for (let t = 0; t < nt; t++) {
    own[t] = block(t);
    const p = parts.get(own[t]) || parts.set(own[t], { lo: [9, 9, 9], hi: [-9, -9, -9] }).get(own[t]);
    for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) {
      const v = pos[idx[t * 3 + k] * 3 + j];
      p.lo[j] = Math.min(p.lo[j], v);
      p.hi[j] = Math.max(p.hi[j], v);
    }
  }
  [...parts.values()].forEach((p, i) => { p.id = i; });
  const solid = new Float32Array(nt * 36);
  for (let t = 0, o = 0; t < nt; t++) {
    const p = parts.get(own[t]);
    for (let k = 0; k < 3; k++) {
      const v = idx[t * 3 + k] * 3;
      for (const x of [pos[v], pos[v + 1], pos[v + 2], nor[v], nor[v + 1], nor[v + 2]]) solid[o++] = x;
      for (let j = 0; j < 3; j++) solid[o++] = (p.lo[j] + p.hi[j]) / 2;
      solid[o++] = p.id; solid[o++] = p.lo[1]; solid[o++] = p.hi[1];
    }
  }

  // Scan points spread evenly over the surface, and each edge of the mesh once.
  const rnd = (() => { let s = 7; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; })();
  const sum = area.reduce((a, b) => a + b, 0);
  const COUNT = 24000;
  const dots = new Float32Array(COUNT * 9);
  let made = 0;
  for (let t = 0, due = 0; t < nt; t++) {
    for (due += (area[t] / sum) * COUNT; due >= 1 && made < COUNT; due--, made++) {
      let [u, v] = [rnd(), rnd()];
      if (u + v > 1) [u, v] = [1 - u, 1 - v];
      const w = [1 - u - v, u, v];
      for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) {
        dots[made * 9 + j] += pos[idx[t * 3 + k] * 3 + j] * w[k];
        dots[made * 9 + 3 + j] += nor[idx[t * 3 + k] * 3 + j] * w[k];
      }
      for (let j = 0; j < 3; j++) dots[made * 9 + 6 + j] = rnd();
    }
  }
  const seen = new Set();
  const lines = [];
  for (let t = 0; t < nt; t++) for (let k = 0; k < 3; k++) {
    const a = idx[t * 3 + k], b = idx[t * 3 + ((k + 1) % 3)], id = Math.min(a, b) * 65536 + Math.max(a, b);
    if (seen.has(id)) continue;
    seen.add(id);
    for (const v of [a * 3, b * 3]) lines.push(pos[v], pos[v + 1], pos[v + 2], nor[v], nor[v + 1], nor[v + 2], 0, 0, 0);
  }
  const spare = new Float32Array(900).map(rnd);
  return { solid, dots, lines: new Float32Array(lines), spare, shot: h.slice(8, 11), crop: h.slice(11, 15) };
}

async function boot() {
  const screen = document.createElement('canvas');
  const gl = screen.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: 'high-performance' });
  if (!gl) throw new Error('WebGL2 is not available');
  const small = Math.min(window.innerWidth, window.innerHeight) < 700; // phones get smaller pictures and lighter work

  const program = (vs, fs) => {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([type, src]) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    });
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const at = {};
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
      const { name, type } = gl.getActiveUniform(p, i);
      at[name.replace('[0]', '')] = [gl.getUniformLocation(p, name), type];
    }
    const set = (values) => Object.entries(values).forEach(([k, v]) => {
      if (!at[k]) return;
      const [loc, type] = at[k];
      if (type === gl.FLOAT) gl.uniform1f(loc, v);
      else if (type === gl.FLOAT_VEC3) gl.uniform3fv(loc, v);
      else if (type === gl.FLOAT_VEC4) gl.uniform4fv(loc, v);
      else gl.uniform1i(loc, v);
    });
    return { p, set };
  };
  // Vertex layout from a list of [name, size, instanced?]
  const mesh = (prog, sets) => {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    sets.forEach(([data, fields, each]) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      const stride = fields.reduce((s, f) => s + f[1], 0) * 4;
      let o = 0;
      fields.forEach(([name, size]) => {
        const loc = gl.getAttribLocation(prog.p, name);
        if (loc >= 0) {
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride, o);
          if (each) gl.vertexAttribDivisor(loc, 1);
        }
        o += size * 4;
      });
    });
    return vao;
  };

  const res = await fetch(`${FILES}.bin`);
  if (!res.ok) throw new Error(`${FILES}.bin: ${res.status}`);
  const shape = readShape(await res.arrayBuffer());

  const P = {
    statue: program(STATUE_V, STATUE_F), dots: program(DOTS_V, DOTS_F), dust: program(DUST_V, DOTS_F),
    ring: program(RING_V, RING_F), army: program(ARMY_V, ARMY_F),
  };
  const quad = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
  const nine = [['aPos', 3], ['aNor', 3], ['aRnd', 3]];
  // The army stands as an arrowhead: 1 in front, then 3, 5, 7 ... Drawn from the back row forward.
  const men = [];
  for (let r = 0, n = 0; n < 1000; r++) for (let k = 0; k < 2 * r + 1 && n < 1000; k++, n++) {
    const side = k % 2 ? (k + 1) / 2 : -k / 2;
    men.push([side * 1.35 + (r % 2 ? 0.2 : 0), -r * 1.15, n, ((n * 7919) % 101) / 101]);
  }
  men.sort((a, b) => a[1] - b[1]);
  const G = {
    statue: mesh(P.statue, [[shape.solid, [['aPos', 3], ['aNor', 3], ['aPart', 4], ['aSpan', 2]]]]),
    dots: mesh(P.dots, [[shape.dots, nine]]), lines: mesh(P.dots, [[shape.lines, nine]]), dust: mesh(P.dust, [[shape.spare, [['aRnd', 3]]]]),
    ring: mesh(P.ring, [[quad, [['aXY', 2]]]]), army: mesh(P.army, [[quad, [['aXY', 2]]], [new Float32Array(men.flat()), [['aMan', 4]], true]]),
  };

  const ramp = gl.createTexture();
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, ramp);
  const px = new Uint8Array(NAMES.flatMap((n) => Array.from({ length: 256 }, (_, i) => [...lerpRamp(FINISHES[n], i), 255]).flat()));
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, NAMES.length, 0, gl.RGBA, gl.UNSIGNED_BYTE, px);
  for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
  for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);

  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, gl.createTexture());
  gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.LUMINANCE_ALPHA, 1, 1, VIEWS, 0, gl.LUMINANCE_ALPHA, gl.UNSIGNED_BYTE, null);
  for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, k, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

  const engine = { ready: false, small, gl };

  // The 40 views come in after the shape.
  engine.loaded = (async () => {
    const pause = () => new Promise((r) => { setTimeout(r, 0); });
    const sheets = await Promise.all(Array.from({ length: SHEETS }, async (_, s) => {
      const im = new Image();
      im.src = `${FILES}-${s}.webp`;
      await im.decode();
      return im;
    }));
    const [sw, sh] = [sheets[0].naturalWidth / COLS, sheets[0].naturalHeight / (VIEWS / SHEETS / COLS)];
    const [w, h] = small ? [sw * 0.7, sh * 0.7] : [sw, sh];
    const cell = document.createElement('canvas');
    cell.width = w;
    cell.height = h;
    const cx = cell.getContext('2d');
    cx.imageSmoothingQuality = 'high';
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.LUMINANCE_ALPHA, w, h, VIEWS, 0, gl.LUMINANCE_ALPHA, gl.UNSIGNED_BYTE, null);
    for (let i = 0; i < VIEWS; i++) {
      const k = Math.floor(i / SHEETS);
      cx.clearRect(0, 0, w, h);
      cx.drawImage(sheets[i % SHEETS], (k % COLS) * sw, Math.floor(k / COLS) * sh, sw, sh, 0, 0, w, h);
      gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, w, h, 1, gl.LUMINANCE_ALPHA, gl.UNSIGNED_BYTE, cell);
      if (i % 4 === 3) await pause();
    }
    gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    engine.ready = true;
  })();

  let cam = {};
  const use = (name, values) => {
    gl.useProgram(P[name].p);
    P[name].set({ uViews: 0, uRamp: 1, uCrop: shape.crop, uShot: shape.shot, uReady: engine.ready ? 1 : 0, uAt: [0, 0, 0], uInk: engine.ink, ...cam, ...values });
    gl.bindVertexArray(G[name]);
  };
  const glow = () => { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, engine.ink ? gl.ONE_MINUS_SRC_ALPHA : gl.ONE); gl.depthMask(false); };
  const over = () => { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(true); };

  // tilt/distance/zoom/aim, and where on the picture the statue stands
  engine.camera = ({ tilt = 0.09, dist = 5.2, zoom = 5.2, aim = 0, x = 0, y = 0 }) => {
    const f = engine.fit;
    cam = { uCam: [tilt, dist, zoom * f.k, aim], uLens: [engine.aspect, f.x + (x * f.k) / engine.aspect, f.y + y * f.k, 0] };
  };
  engine.statue = ({ yaw = 0, below = 'bronze', above = below, line = 9, lineGlow = 0, printTo = 9, partTo = 9, printGlow = 0, layers = 0, apart = 0, tint = 0, light = [-0.4, 0.6, 0.6], shine = 0.6, mirror = 0, fade = 1, at = [0, 0, 0] }) => {
    if (!engine.ready) return;
    over();
    gl.enable(gl.DEPTH_TEST);
    use('statue', { uYaw: yaw, uApart: apart, uMirror: mirror, uAt: at, uFinish: [row(below), row(above), line, lineGlow], uPrint: [printTo, partTo, printGlow, layers], uLight: [...light, shine], uTint: tint, uFade: fade, uTints: [0.85, 0.24, 0.2, 0.95, 0.72, 0.22, 0.16, 0.55, 0.5, 0.9, 0.88, 0.82, 0.42, 0.26, 0.62, 0.3, 0.6, 0.24] });
    gl.drawArrays(gl.TRIANGLES, 0, shape.solid.length / 12);
    gl.disable(gl.DEPTH_TEST);
  };
  engine.dots = ({ yaw = 0, gather = 1, blow = 0, time = 0, size = 11, shade = 1, at = [0, 0, 0] }) => {
    glow();
    use('dots', { uYaw: yaw, uFly: [gather, blow, time, size * engine.scale], uRound: 1, uShade: shade, uAt: at });
    gl.drawArrays(gl.POINTS, 0, (shape.dots.length / 9) * (small ? 0.6 : 1));
  };
  engine.wires = ({ yaw = 0, shade = 0.3, at = [0, 0, 0] }) => {
    glow();
    use('dots', { uYaw: yaw, uFly: [1, 0, 0, 1], uRound: 0, uShade: shade, uAt: at });
    gl.bindVertexArray(G.lines);
    gl.drawArrays(gl.LINES, 0, shape.lines.length / 9);
  };
  engine.dust = ({ time = 0, amount = 1, size = 13 }) => {
    glow();
    use('dust', { uFly: [amount, 0, time, size * engine.scale], uRound: 1 });
    gl.drawArrays(gl.POINTS, 0, small ? 120 : 300);
  };
  engine.ring = ({ yaw = 0, light = 1, dark = 0, at = [0, 0, 0] }) => {
    over();
    gl.depthMask(false);
    use('ring', { uYaw: yaw, uGlow: light, uDark: dark, uAt: at });
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  engine.army = ({ count = 1, time = 0, size = 1, turn = 0.5, finish = 'bronze', fog = [0.85, 0.69, 0.33] }) => {
    if (!engine.ready) return;
    gl.disable(gl.DEPTH_TEST);
    over();
    gl.depthMask(false);
    use('army', { uArmy: [count, time, size, turn], uFog: fog, uSkin: row(finish) });
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, men.length);
  };

  // Draws one picture and copies it to its own canvas.
  engine.paint = (view, dt) => {
    const { canvas, ctx } = view;
    engine.ink = view.state.paper ? 1 : 0;
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.75 : 2) * engine.quality;
    const w = Math.max(2, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(2, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    if (screen.width < w || screen.height < h) { screen.width = Math.max(screen.width, w); screen.height = Math.max(screen.height, h); }
    gl.viewport(0, 0, w, h);
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(0, 0, w, h);
    gl.depthMask(true);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    engine.aspect = w / h;
    engine.fit = { x: 0, y: 0, k: 1 };
    if (view.box) { // the statue stands in this part of the page; dust and sparks may fly over the whole canvas
      const c = canvas.getBoundingClientRect();
      const b = view.box.getBoundingClientRect();
      engine.fit = { x: ((b.left + b.width / 2 - c.left) / c.width) * 2 - 1, y: 1 - ((b.top + b.height / 2 - c.top) / c.height) * 2, k: b.height / c.height };
    }
    engine.scale = (h / 900) * engine.fit.k;
    view.scene(engine, view.state, dt, view);
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(screen, 0, screen.height - h, w, h, 0, 0, w, h);
  };
  engine.quality = 1;
  engine.lost = false;
  screen.addEventListener('webglcontextlost', () => { engine.lost = true; });
  return engine;
}

let starting;
const views = new Set();
let frame = 0;
let last = 0;
let slow = 0;

function tick(now) {
  frame = 0;
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  let live = false;
  views.forEach((v) => {
    if (!v.on || v.engine.lost) return;
    live = true;
    v.state.time = (v.state.time || 0) + dt;
    v.engine.paint(v, dt);
    // A slow phone or PC gets a slightly softer picture instead of a jerky one.
    slow = slow * 0.96 + (dt > 0.027 ? 0.04 : 0);
    if (slow > 0.6 && v.engine.quality > 0.8) { v.engine.quality = 0.8; slow = 0; }
  });
  if (live) frame = requestAnimationFrame(tick);
}
const wake = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); } };

export const can3D = () => {
  if (navigator.connection?.saveData) return false;
  try { return Boolean(document.createElement('canvas').getContext('webgl2')); } catch { return false; }
};

// Puts a scene on a canvas. It only draws while the canvas is on screen. Returns a function that removes it.
export async function show(canvas, scene, state, box) {
  starting ||= boot();
  const engine = await starting;
  await engine.loaded; // the still picture stays until the whole statue can be drawn
  const view = { canvas, ctx: canvas.getContext('2d'), scene, state, box, engine, on: false };
  views.add(view);
  const io = new IntersectionObserver(([e]) => { view.on = e.isIntersecting; if (view.on) wake(); }, { rootMargin: '80px' });
  io.observe(canvas);
  return () => { io.disconnect(); views.delete(view); };
}
