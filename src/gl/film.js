// The seven motion graphics of the making process. All seven are drawn from the same pair of pictures
// (krishna-grey and krishna-painted, which line up exactly), so it is one statue from sketch to finish.
// One hidden WebGL canvas draws each film that is on screen and copies it to that film's own canvas.

const W = 614;
const H = 756;

const FRAG = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uG, uC; // uG: r light, g inside the statue, b height, a outline.  uC: the painted statue, a: how round the body is there
uniform float uStep, uT, uTime, uAsp, uClear; uniform vec2 uLean;
const vec3 GOLD = vec3(.80,.60,.27), RED = vec3(.80,.02,.16), IVORY = vec3(.97,.94,.89), HOT = vec3(1.,.55,.16), BG = vec3(.066,.049,.046);
const float A = ${(W / H).toFixed(5)};
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float box(vec2 p, vec2 b) { vec2 d = abs(p) - b; return max(d.x, d.y); }
float fill(float d) { return smoothstep(.0025, -.0025, d); }
float line(float x, float w) { float f = abs(fract(x - .5) - .5) / fwidth(x); return 1. - smoothstep(w, w + 1., f); }
// Turns the statue a little. The body counts as one smooth round shape, so the face and hands move as a whole and never tear.
vec2 relief(vec2 s, vec2 k) { return s + k * (texture(uC, s).a - .55); }
float turnLight(vec2 s, float x) { return clamp(1. + x * 2.2 * (texture(uC, s - vec2(.03, 0)).a - texture(uC, s + vec2(.03, 0)).a), .74, 1.14); }
// The painted picture has bare background beside the flute where the grey one has a ribbon; leave that out.
float keep(vec2 s, vec3 c) { return 1. - (1. - smoothstep(.05, .10, distance(c, vec3(.165, .146, .116)))) * step(s.x, .44) * step(.17, s.y) * step(s.y, .42); }
float ease(float x) { x = clamp(x, 0., 1.); return 1. - pow(1. - x, 3.); }

void main() {
  vec2 s = vec2((vUv.x - .5) * uAsp / A, vUv.y - .5) * 1.03 + .5; // place in the picture, y down
  vec2 q = vec2((s.x - .5) * A, s.y - .5);                         // the same, with square units
  float pool = exp(-dot(q * vec2(1.5, 1.1), q * vec2(1.5, 1.1)) * 6.);
  vec3 base = BG + pool * vec3(.12, .062, .04), col = base; float body = 0.; // body: where the picture is solid
  float turn = sin(uTime * .8) * .6 + uLean.x; vec2 sway = vec2(turn * .034, uLean.y * .016);
  int n = int(uStep + .5);

  if (n == 0) { // IDEA: a drawing appears, over construction lines
    vec4 g = texture(uG, s); float f = uT * 1.45, d = s.y * .75 + s.x * .22 + (noise(s * 6.) - .5) * .24;
    float on = smoothstep(f, f - .1, d);
    col += GOLD * .10 * max(line(q.x * 14., .2), line(q.y * 14., .2));
    float guide = 0.; vec3 c[4] = vec3[4](vec3(.02, -.27, .15), vec3(-.03, -.02, .2), vec3(-.03, .22, .26), vec3(-.02, 0., .455));
    for (int i = 0; i < 4; i++) { vec2 e = q - c[i].xy; float a = atan(e.y, e.x) / 6.2832 + .5;
      guide += smoothstep(.0035, .001, abs(length(e) - c[i].z)) * step(a, uT * 5. - float(i) * .25); }
    guide += smoothstep(.003, .001, abs(q.x + .02)) * step(abs(q.y), uT * 2.);
    col += GOLD * .5 * guide;
    float ink = smoothstep(.10, .42, g.a) * on, dark = (1. - smoothstep(.05, .5, g.r)) * g.g;
    ink = max(ink, smoothstep(.25, .8, sin((q.x + q.y) * 520.)) * dark * on * .5);
    col = mix(col, IVORY, clamp(ink, 0., 1.) * .95);
    col += GOLD * exp(-abs(d - f + .05) * 38.) * (g.a * 3. + g.g * .25);
  } else if (n == 1) { // MODEL: wire on one side of the line, clay on the other
    vec2 r = relief(s, sway); vec4 g = texture(uG, r);
    vec2 e = (q - vec2(0., .455)) * vec2(1., 4.2); float R = length(e), a = atan(e.y, e.x) / 6.2832 + uTime * .06;
    col += GOLD * (.7 * smoothstep(.006, .001, abs(R - .4)) + .5 * line(a * 60., .3) * step(.41, R) * step(R, .44));
    vec2 w = (r + g.b * vec2(.10, .16)) * vec2(44., 54.);
    float wire = max(line(w.x, .35), line(w.y, .35)), cut = mix(1.35, -.3, smoothstep(.22, .85, uT)), side = smoothstep(cut - .04, cut + .3, s.y); // the clay grows up through the net, softly
    vec3 clay = vec3(1., .95, .88) * pow(g.r, .9) * 1.35 * turnLight(s, turn), mesh = GOLD * (.10 + wire * (.35 + g.r * 1.9));
    body = g.g * smoothstep(0., .12, uT);
    col = mix(col, mix(mesh, clay, side), body);
    col += GOLD * wire * side * (1. - side) * 1.6 * body;
  } else if (n == 2) { // PRINT: layer on layer under the nozzle
    vec4 g = texture(uG, s); float y = mix(.95, .035, clamp(uT * 1.12, 0., 1.)), up = step(y, s.y);
    col += GOLD * .13 * line(q.x * 18., .2) * smoothstep(.93, 1., s.y);
    col = mix(col, vec3(.16, .13, .12), fill(box(q - vec2(0., .468), vec2(.43, .014))));
    col += GOLD * .16 * g.a * (1. - up);
    float lay = .8 + .2 * sin(s.y * 880.);
    body = g.g * up;
    col = mix(col, vec3(1., .96, .9) * pow(g.r, .85) * 1.45 * lay, body);
    col += HOT * exp(-(s.y - y) * 45.) * up * g.g * 1.3;
    float live = 1. - smoothstep(.93, 1., uT), nx = -.02 + .24 * sin(uTime * 4.6), ty = y - .5 - .004;
    vec2 t = q - vec2(nx, ty);
    float bar = fill(box(q - vec2(0., ty - .085), vec2(.62, .011))), rail = .5 + .5 * smoothstep(.011, -.011, q.y - ty + .085);
    col = mix(col, vec3(.34, .30, .28) * rail, bar * live);
    body = max(body, live * max(bar, max(fill(box(t - vec2(0., -.09), vec2(.042, .032))), fill(box(t - vec2(0., -.043), vec2(.02, .014))))));
    col = mix(col, RED * .85, fill(box(t - vec2(0., -.09), vec2(.042, .032))) * live);
    col = mix(col, vec3(.62, .5, .3), fill(box(t - vec2(0., -.043), vec2(.02, .014))) * live);
    col = mix(col, GOLD, fill(max(abs(t.x) - .004 - max(-t.y, 0.) * .45, max(t.y, -t.y - .03))) * live);
    col += HOT * live * (exp(-length(t) * 55.) * 1.5 + exp(-length(t) * 12.) * .3);
  } else if (n == 3) { // JOIN: printed parts fly in from the base up, then the supports drop away
    float cuts[6] = float[6](0., .31, .47, .63, .79, 1.); float flash = 0.;
    float drop = smoothstep(.72, .98, uT), sup = smoothstep(.25, .1, abs(fract(s.x * 24.) - .5)) + smoothstep(.12, .04, abs(fract((s.y - drop * .3) * 14. + s.x * 6.) - .5));
    vec4 g0 = texture(uG, s);
    col = mix(col, RED * .75, clamp(sup, 0., 1.) * step(.27, s.x) * step(s.x, .7) * step(.66 + drop * .3, s.y) * step(s.y, .92) * (1. - drop) * smoothstep(.45, .6, uT) * (1. - g0.g));
    for (int i = 4; i >= 0; i--) {
      float k = ease((uT - .02 - float(4 - i) * .095) * 3.4), way = mod(float(i), 2.) * 2. - 1.;
      vec2 r = s - vec2(way * .55, -.10) * (1. - k); vec4 g = texture(uG, r);
      float in_ = step(cuts[i], r.y) * step(r.y, cuts[i + 1]) * g.g;
      vec3 tint = i == 1 || i == 3 ? vec3(1., .86, .62) : vec3(1., .96, .9);
      tint = mix(tint, vec3(1., .96, .9), smoothstep(.6, .8, uT));
      col = mix(col, tint * pow(g.r, .85) * 1.4, in_ * smoothstep(0., .25, k)); body = max(body, in_ * smoothstep(0., .25, k));
      flash += exp(-abs(s.y - cuts[i + 1]) * 130.) * exp(-pow((k - .97) * 26., 2.)) * step(float(i), 3.5) * g0.g;
      flash += exp(-abs(s.y - cuts[i + 1]) * 260.) * .35 * smoothstep(.8, .55, uT) * step(.99, k) * step(float(i), 3.5) * g0.g;
    }
    col += (GOLD + .2) * flash;
  } else if (n == 4) { // PAINT: colour runs over the grey
    vec2 r = relief(s, sway * .7); vec4 g = texture(uG, r); vec3 c = texture(uC, r).rgb; if (uClear > .5) g.g *= mix(1., keep(r, c), smoothstep(.45, .7, uT)); body = g.g;
    float f = uT * 1.5 - .06, d = s.y * .82 + noise(s * 5.) * .3 + noise(s * 26.) * .07, k = smoothstep(f, f - .035, d);
    float wet = exp(-abs(d - f + .02) * 34.);
    col = mix(col, mix(vec3(1., .97, .93) * pow(g.r, .9) * 1.2, c * 1.12, k) * turnLight(s, turn) + wet * (c * .9 + .12), g.g);
    for (int i = 0; i < 26; i++) { float fi = float(i), life = fract(uTime * .7 + hash(vec2(fi, 3.))); // spray
      vec2 at = vec2(mix(.62, .02 + (hash(vec2(fi, 1.)) - .5) * .3, life), f - .72 + (hash(vec2(fi, 2.)) - .5) * .22 * life);
      vec3 ink = i % 3 == 0 ? RED : i % 3 == 1 ? GOLD : vec3(.2, .42, .72);
      col += ink * smoothstep(.007, .001, length(q - at)) * (1. - life) * step(uT, .75) * 1.3; }
  } else if (n == 5) { // CHECK: a light passes over it, with a ruler and corner marks
    vec4 g = texture(uG, s); vec3 c = texture(uC, s).rgb; if (uClear > .5) g.g *= keep(s, c);
    float y = .5 - .47 * cos(uTime * 1.15), near = exp(-abs(s.y - y) * 9.), hit = exp(-abs(s.y - y) * 160.);
    body = g.g; col = mix(col, c * (.38 + near * .95), g.g);
    col += GOLD * g.a * near * 1.1 + (GOLD + .15) * hit * (.35 + g.g * .9) * step(abs(q.x), .44);
    float tick = line((s.y - .055) * 44., .4), longer = step(abs(mod(floor((s.y - .055) * 44. + .5), 5.)), .5);
    float rule = step(.05, s.y) * step(s.y, .925);
    col += GOLD * rule * (.9 * smoothstep(.003, .001, abs(q.x + .43)) + .8 * tick * step(-.43, q.x) * step(q.x, -.415 + longer * .02));
    vec2 m = abs(q) - vec2(.47, .47); float corner = step(max(m.x, m.y), 0.) * step(-.006, max(m.x, m.y)) * step(-.07, min(m.x, m.y));
    col += IVORY * corner * .8;
  } else { // DONE: the finished piece under the light
    float z = 1.06 - .06 * uT; vec2 r = relief((s - .5) * z + .5, sway * .8); vec4 g = texture(uG, r); vec3 c = texture(uC, r).rgb; if (uClear > .5) g.g *= keep(r, c);
    float side = smoothstep(-.02, .22, s.x) * smoothstep(1.02, .78, s.x);
    body = g.g; col = mix(col, c * mix(1., 1.1 * turnLight(s, turn), g.g), uClear > .5 ? g.g : max(side, 0.));
    vec2 l = q - vec2(.34, -.62); float a = atan(l.x, l.y);
    float ray = (.5 + .5 * sin(a * 22. + uTime * .35)) * (.5 + .5 * sin(a * 9. - uTime * .22)) * exp(-length(l) * 1.3) * smoothstep(.9, .1, abs(a + .5));
    col += vec3(1., .78, .45) * ray * .42;
    float band = exp(-pow((s.x + s.y * .5 - fract(uTime * .17) * 2.2 + .2) * 7., 2.));
    col += vec3(1., .88, .6) * band * pow(max(dot(c, vec3(.45, .4, .15)), 0.), 1.6) * g.g * .55;
    for (int i = 0; i < 22; i++) { float fi = float(i); vec2 at = vec2(hash(vec2(fi, 7.)) - .5, .5 - fract(hash(vec2(fi, 8.)) + uTime * .035 * (.5 + hash(vec2(fi, 9.)))));
      at.x = at.x * 1.1 + sin(uTime * .4 + fi) * .02; col += vec3(1., .8, .5) * smoothstep(.006, .0005, length(q - at)) * .55; }
  }
  vec2 v = vUv - .5;
  if (uClear > .5) { // no background: only the statue is solid, and light is added to whatever is behind
    vec2 rim = smoothstep(vec2(0.), vec2(.14), vUv) * smoothstep(vec2(1.), vec2(.86), vUv);
    vec3 c = mix(max(col - base, 0.) * rim.x * rim.y, col, clamp(body, 0., 1.));
    c = min(c, 1.); o = vec4(c, max(body, max(c.r, max(c.g, c.b))));
    return;
  }
  col *= 1. - dot(v, v) * .55;
  o = vec4(col, 1.);
}`;

const SPAN = [6, 7, 8, 7.5, 7, 6, 9]; // seconds for one run of each film
const STILL = [0.98, 0.6, 0.62, 0.98, 0.42, 0.5, 0.6]; // the frame to show when motion is off

const rest = () => new Promise((r) => setTimeout(r, 0));
const picture = async (src) => {
  const im = new Image();
  im.src = src;
  await im.decode();
  const c = Object.assign(document.createElement('canvas'), { width: W, height: H });
  const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(im, 0, 0, W, H);
  return x.getImageData(0, 0, W, H);
};

// Light, inside or outside, height and outline of the grey statue. Its background is one flat grey, so
// "outside" is everything of that grey that can be reached from the edge of the picture.
async function study({ data }) {
  const N = W * H;
  const lum = new Float32Array(N);
  for (let i = 0; i < N; i++) lum[i] = (data[i * 4] + data[i * 4 + 1] + data[i * 4 + 2]) / 3;
  const inside = new Float32Array(N).fill(1);
  const todo = [];
  const visit = (i) => { if (inside[i] && Math.abs(lum[i] - 48) < 7) { inside[i] = 0; todo.push(i); } };
  for (let x = 0; x < W; x++) { visit(x); visit(N - W + x); }
  for (let y = 0; y < H; y++) { visit(y * W); visit(y * W + W - 1); }
  while (todo.length) {
    const i = todo.pop();
    if (i % W) visit(i - 1);
    if (i % W < W - 1) visit(i + 1);
    if (i >= W) visit(i - W);
    if (i < N - W) visit(i + W);
  }
  // Average over 2r + 1 pixels, across and then down, with a running sum. It rests between the passes so the page keeps moving.
  const blur = async (src, r) => {
    let a = src;
    for (const [step, len, lines, next] of [[1, W, H, W], [W, H, W, 1]]) {
      const b = new Float32Array(N);
      for (let line = 0; line < lines; line++) {
        const at = (k) => a[line * next + Math.min(Math.max(k, 0), len - 1) * step];
        let sum = 0;
        for (let d = -r; d <= r; d++) sum += at(d);
        for (let k = 0; k < len; k++) {
          b[line * next + k * step] = sum / (2 * r + 1);
          sum += at(k + r + 1) - at(k - r);
        }
      }
      a = b;
      await rest();
    }
    return a;
  };
  await rest();
  const cut = inside.map((v, i) => v * lum[i]);
  const soft = await blur(inside, 1);
  const high = await blur(cut, 9);
  const calm = await blur(cut, 1);
  const round = await blur(await blur(inside, 38), 26);
  const out = new Uint8Array(N * 4);
  for (let i = 0; i < N; i++) {
    const at = (d) => calm[Math.min(Math.max(i + d, 0), N - 1)];
    const edge = Math.hypot(at(1) - at(-1), at(W) - at(-W));
    out[i * 4] = lum[i];
    out[i * 4 + 1] = Math.max(0, soft[i] * 1.6 - 0.6) * 255;
    out[i * 4 + 2] = high[i];
    out[i * 4 + 3] = Math.min(255, edge * 3.2);
  }
  return { out, round };
}

let starting;
async function boot() {
  const [grey, painted] = await Promise.all(['grey', 'painted'].map((n) => picture(`/images/finish/krishna-${n}.webp`)));
  const screen = document.createElement('canvas');
  const gl = screen.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'high-performance' });
  if (!gl) throw new Error('WebGL2 is not available');
  const p = gl.createProgram();
  const vert = `#version 300 es
in vec2 a; out vec2 vUv; void main() { vUv = vec2(a.x, -a.y) * .5 + .5; gl_Position = vec4(a, 0., 1.); }`;
  const shaders = [];
  for (const [type, src] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, FRAG]]) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(p, s);
    shaders.push(s);
  }
  gl.linkProgram(p);
  // The graphics card builds the program in the background; asking for it too early would freeze the page.
  const later = gl.getExtension('KHR_parallel_shader_compile');
  while (later && !gl.isContextLost() && !gl.getProgramParameter(p, later.COMPLETION_STATUS_KHR)) await new Promise((r) => setTimeout(r, 30));
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(shaders.map((s) => gl.getShaderInfoLog(s)).join('\n'));
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(p, 0, 'a');
  gl.vertexAttribPointer(gl.getAttribLocation(p, 'a'), 2, gl.FLOAT, false, 0, 0);
  const { out, round } = await study(grey);
  const colour = new Uint8Array(painted.data.buffer);
  for (let i = 0; i < round.length; i++) colour[i * 4 + 3] = round[i] * 255;
  [out, colour].forEach((px, i) => {
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, px);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  });
  const at = Object.fromEntries(['uG', 'uC', 'uStep', 'uT', 'uTime', 'uAsp', 'uLean', 'uClear'].map((n) => [n, gl.getUniformLocation(p, n)]));
  gl.uniform1i(at.uG, 0);
  gl.uniform1i(at.uC, 1);
  return (film, time) => {
    const { canvas, ctx, step } = film;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(2, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(2, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    if (screen.width < w || screen.height < h) { screen.width = Math.max(screen.width, w); screen.height = Math.max(screen.height, h); }
    gl.viewport(0, 0, w, h);
    gl.uniform1f(at.uStep, step);
    gl.uniform1f(at.uT, film.still ? STILL[step] : Math.min((time % (SPAN[step] + 1.6)) / SPAN[step], 1)); // holds the last frame for a moment
    gl.uniform1f(at.uTime, film.still ? 1.4 : time);
    gl.uniform1f(at.uAsp, w / h);
    gl.uniform1f(at.uClear, film.clear ? 1 : 0);
    gl.uniform2f(at.uLean, film.x || 0, film.y || 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (film.clear) ctx.clearRect(0, 0, w, h);
    ctx.drawImage(screen, 0, screen.height - h, w, h, 0, 0, w, h);
  };
}

// Gets everything ready before the first film is needed.
export const warm = () => (starting ||= boot());

// Plays film number "step" on a canvas, from the start each time it comes on screen. Returns a function that ends it.
// live lets the page talk to it: { reel: go through all seven, paused, onStep(step), onTick(0 to 1) }.
// live.first: the film to begin with. It gets live.go(step), which starts a film from the beginning.
export async function play(canvas, step, still, live = {}) {
  const draw = await warm();
  const clear = 'clear' in canvas.dataset; // without its background, for 3D behind it
  const film = { canvas, clear, ctx: canvas.getContext('2d', { alpha: clear }), step: live.first ?? (still && live.reel ? 6 : step), still };
  let raf = 0;
  let from = 0;
  let last = 0;
  const tick = (now) => {
    if (live.paused && !still) from += now - last;
    last = now;
    const whole = SPAN[film.step] + 0.8;
    if (live.reel && !still && now - from > whole * 1000) { film.step = (film.step + 1) % 7; from = now; live.onStep?.(film.step); }
    const time = Math.max(now - from, 0) / 1000;
    draw(film, time);
    live.onTick?.(still ? 1 : Math.min(time / whole, 1));
    if (!still) raf = requestAnimationFrame(tick);
  };
  live.go = (s = film.step) => { film.step = s; from = last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
  const io = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(raf);
    if (e.isIntersecting) { from = last = performance.now(); raf = requestAnimationFrame(tick); }
  }, { threshold: 0.15 });
  io.observe(canvas);
  const lean = (e) => {
    const b = canvas.getBoundingClientRect();
    film.x = ((e.clientX - b.left) / b.width) * 2 - 1;
    film.y = ((e.clientY - b.top) / b.height) * 2 - 1;
  };
  const rest = () => { film.x = film.y = 0; };
  const over = canvas.closest('[data-lean]') || canvas; // the pointer turns the statue from anywhere in here
  over.addEventListener('pointermove', lean);
  over.addEventListener('pointerleave', rest);
  return () => { io.disconnect(); cancelAnimationFrame(raf); over.removeEventListener('pointermove', lean); over.removeEventListener('pointerleave', rest); };
}
