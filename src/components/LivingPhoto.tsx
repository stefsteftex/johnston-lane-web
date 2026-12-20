"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Photo } from "./Photo";

/**
 * A photograph whose water and sky keep moving.
 * The picture is read once to find its blue and open-sky areas; a small WebGL program then
 * drifts the sky and ripples the water there, leaving houses, sand and trees still.
 * If the browser cannot do this, or the visitor prefers reduced motion, the plain photograph shows.
 */
const VERT = `attribute vec2 p; varying vec2 v; void main(){ v = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;
// Add ?motion=mask to any page address to see, tinted red, exactly which parts of each photo move.
const DEBUG = typeof window !== "undefined" && new URLSearchParams(window.location.search).get("motion") === "mask";

const FRAG = `
precision mediump float;
varying vec2 v;
uniform sampler2D img, mask;
uniform vec2 size, offset;
uniform float t, amp, surge, glide, aspect, dbg;
uniform vec4 car;
uniform vec2 carSize;
float box(vec2 q, vec2 b, float r){ vec2 d = abs(q) - b + r; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r; }
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y); }
float fbm(vec2 p){ return 0.5 * n(p) + 0.3 * n(p * 2.1 + 3.7) + 0.2 * n(p * 4.3 + 9.1); }
void main(){
  vec2 uv = offset + vec2(v.x, 1.0 - v.y) * size;
  float m = texture2D(mask, uv).r;
  float sky = 1.0 - smoothstep(0.34, 0.58, uv.y);
  // How bright the picture is here: breaking waves and big clouds are the bright parts, and they move most.
  float lum = dot(texture2D(img, uv).rgb, vec3(0.299, 0.587, 0.114));
  float cloud = smoothstep(0.5, 0.82, lum);
  float foam = smoothstep(0.52, 0.82, lum);
  // Sky: clouds slide and reshape, slowly.
  vec2 a = uv * 2.2 + vec2(t * 0.055, t * 0.012);
  vec2 drift = vec2(fbm(a) - 0.5, fbm(a + 11.3) - 0.5) * vec2(0.026, 0.011) * (1.0 + 1.4 * cloud);
  // Water: a slow swell with shorter ripples on top. With surge on, it comes in and draws back out like surf
  // instead of travelling one way down the picture.
  float tw = mix(t, sin(t * 0.38) * 5.0 + sin(t * 0.17) * 1.5, surge);
  float swell = sin(uv.y * 24.0 - tw * 0.7 + fbm(uv * 3.0) * 4.0);
  vec2 b = vec2(uv.x * 20.0 + t * 0.5 * (1.0 - surge), uv.y * 64.0 - tw * 0.75);
  vec2 ripple = vec2(n(b) - 0.5, n(b + 5.2) - 0.5) * vec2(0.011, 0.005);
  ripple += vec2(swell * 0.0045, swell * 0.0022);
  // The whole sheet of water pushing toward the shore and sliding back.
  ripple.y += surge * cos(t * 0.38) * 0.006;
  ripple += vec2(fbm(uv * 5.0 + vec2(t * 0.12, t * 0.05)) - 0.5, 0.0) * 0.008;
  ripple *= 1.0 + 1.7 * foam;
  // Glide: for mountain and skyline pictures. Only the sky moves, as one broad, slow slide in a single direction;
  // hills, haze and trees stay still, with no sparkle laid over them.
  float top = 1.0 - smoothstep(0.30, 0.50, uv.y);
  vec2 slide = vec2(0.5 * fbm(vec2(uv.x * 1.1 - t * 0.03, uv.y * 0.8)) + 0.5 * sin(uv.x * 2.0 - t * 0.05), 0.0) * 0.012 * (1.0 + cloud);
  drift = mix(drift, slide, glide);
  ripple *= 1.0 - glide;
  m *= mix(1.0, top, glide);
  vec2 d = mix(ripple, drift, sky) * m * 1.5 * amp;
  // Never pull a roof, railing or shoreline into the moving area: fade the movement out where it would reach something solid.
  d *= min(texture2D(mask, clamp(uv + d, 0.0, 1.0)).r, texture2D(mask, clamp(uv - d, 0.0, 1.0)).r);
  vec3 c = texture2D(img, clamp(uv + d, 0.0, 1.0)).rgb;
  float water = m * (1.0 - sky) * (1.0 - glide);
  // Light catching the water, and the white of a breaking wave swelling and fading.
  float glint = pow(n(vec2(uv.x * 90.0 + t * 1.3, uv.y * 240.0 - tw * 1.9)), 9.0);
  c += glint * 0.32 * water;
  c += (n(vec2(uv.x * 34.0 + t * 0.35, uv.y * 80.0 - tw * 0.55)) - 0.45) * 0.28 * foam * water;
  // Big clouds brighten and dim a little as they pass.
  c += (fbm(uv * 1.8 + vec2(t * 0.05, 0.0)) - 0.5) * 0.13 * cloud * m * sky * (1.0 - 0.6 * glide);
  // A car seen from behind, driving away along a road in the picture. It shrinks and slows as it gets further off.
  if (carSize.x > 0.0) {
    float s = fract(abs(t) * 0.014);
    float f = (1.0 - exp(-2.4 * s)) / (1.0 - exp(-2.4));
    vec2 p = mix(car.xy, car.zw, f);
    vec2 q = (uv - p) * vec2(aspect, 1.0) / mix(carSize.x, carSize.y, f);
    float vis = smoothstep(0.0, 0.05, s) * (1.0 - smoothstep(0.88, 1.0, s));
    float shade = 1.0 - smoothstep(0.25, 0.8, length((q - vec2(0.06, 0.42)) * vec2(0.85, 1.7)));
    c *= 1.0 - 0.5 * shade * vis;
    float body = 1.0 - smoothstep(-0.05, 0.04, box(q, vec2(0.5, 0.42), 0.15));
    vec3 paint = mix(vec3(0.13, 0.14, 0.16), vec3(0.42, 0.43, 0.45), smoothstep(0.15, -0.42, q.y));
    float glass = 1.0 - smoothstep(-0.04, 0.04, box(q - vec2(0.0, -0.13), vec2(0.36, 0.11), 0.06));
    paint = mix(paint, vec3(0.07, 0.10, 0.13), glass);
    float lamps = (1.0 - smoothstep(0.04, 0.1, length((q - vec2(0.35, 0.2)) * vec2(1.0, 1.7)))) + (1.0 - smoothstep(0.04, 0.1, length((q - vec2(-0.35, 0.2)) * vec2(1.0, 1.7))));
    paint = mix(paint, vec3(0.86, 0.13, 0.09), clamp(lamps, 0.0, 1.0));
    c = mix(c, paint, body * vis);
  }
  // Checking mode (?motion=mask): what moves is tinted red, what stays still is left as it is.
  c = mix(c, vec3(1.0, 0.1, 0.1), dbg * m * 0.6);
  gl_FragColor = vec4(c, 1.0);
}`;

/** Marks the parts of a picture that are water or open sky, on a coarse grid. */
function fluidMask(image: HTMLImageElement, still: number[][] = [], n = 144): Uint8Array | null {
  const canvas = document.createElement("canvas");
  canvas.width = n; canvas.height = n;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.drawImage(image, 0, 0, n, n);
  let px: Uint8ClampedArray;
  try { px = ctx.getImageData(0, 0, n, n).data; } catch { return null; }
  const at = (x: number, y: number, k: number) => px[(Math.min(n - 1, Math.max(0, y)) * n + Math.min(n - 1, Math.max(0, x))) * 4 + k]!;
  let m = new Float32Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const r = at(x, y, 0), g = at(x, y, 1), b = at(x, y, 2);
    const lum = (r + g + b) / 3;
    // Strongly coloured teal and green-blue is paint, not sea or sky.
    const paint = g > b + 6 && Math.max(r, g, b) - Math.min(r, g, b) > 60;
    const blue = b > r + 10 && b > g - 14 && !paint;
    // Smooth, bright areas in the upper half are sky even when they are not blue (sunsets, overcast).
    const rough = Math.abs(lum - (at(x + 1, y, 0) + at(x + 1, y, 1) + at(x + 1, y, 2)) / 3) + Math.abs(lum - (at(x, y + 1, 0) + at(x, y + 1, 1) + at(x, y + 1, 2)) / 3);
    // How sharp the picture is around this spot. Roof lines, walls, windows and leaves have hard edges;
    // sky and open water do not.
    let edge = 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) edge = Math.max(edge, Math.abs(lum - (at(x + dx, y + dy, 0) + at(x + dx, y + dy, 1) + at(x + dx, y + dy, 2)) / 3));
    // Trees, lawns and hillsides: green leading, or dark. They never move.
    const leaf = (g > b + 2 && g >= r - 6) || lum < 55;
    // A white or pale wall is smooth and bright like an overcast sky, but it is warm and its top is a hard line
    // against the sky. Open sky has to be cool, very smooth and in the upper part of the picture.
    const openSky = y < n * 0.45 && lum > 115 && rough < 6 && b >= r - 4 && edge < 14;
    // Gulf water is often grey-green rather than blue: cool, low-colour, mid-brightness.
    const grey = lum > 80 && lum < 190 && b >= r - 6 && g >= r - 6 && Math.max(r, g, b) - Math.min(r, g, b) < 40;
    m[y * n + x] = leaf ? 0 : blue && (edge < 34 || b > r + 30) ? 1 : openSky ? 0.85 : grey && edge < 30 ? 0.6 : 0;
  }
  // The white of a breaking wave is not blue, but it belongs to the water around it.
  const first = m.slice();
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if (first[y * n + x]! > 0) continue;
    const r = at(x, y, 0), g = at(x, y, 1), b = at(x, y, 2);
    if ((r + g + b) / 3 < 150 || Math.abs(r - b) > 28) continue;
    let near = 0;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
      const xx = x + dx, yy = y + dy;
      if (xx >= 0 && yy >= 0 && xx < n && yy < n && first[yy * n + xx]! >= 0.6) near++;
    }
    if (near >= 8) m[y * n + x] = 1;
  }
  // Pale sky has to hang down from the top of the frame, column by column, without a hard line in between.
  // A pale wall or roof below the sky line fails this and stays still.
  for (let x = 0; x < n; x++) {
    let open = true;
    for (let y = 0; y < n; y++) {
      const i = y * n + x, v = m[i]!;
      if (v === 0.85 && !open) m[i] = 0;
      if (v === 0) open = false;
    }
  }
  // Keep only areas that behave like sky or open water: joined to the top edge, or large.
  // A blue wall, roof or car is a small island in the picture and stays still.
  const label = new Int32Array(n * n).fill(-1);
  const keep: boolean[] = [];
  for (let i = 0; i < n * n; i++) {
    if (m[i] === 0 || label[i] !== -1) continue;
    const id = keep.length, stack = [i];
    let area = 0, top = false, edge = false, greys = 0;
    label[i] = id;
    while (stack.length) {
      const c = stack.pop()!, cx = c % n, cy = (c - cx) / n;
      area++;
      if (m[c]! < 0.7) greys++;
      if (cy === 0) top = true;
      if (cy === 0 || cx === 0 || cx === n - 1) edge = true;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
        const x = cx + dx, y = cy + dy;
        if (x < 0 || y < 0 || x >= n || y >= n) continue;
        const j = y * n + x;
        if (m[j] !== 0 && label[j] === -1) { label[j] = id; stack.push(j); }
      }
    }
    // Grey areas must be big and run off the frame, like a sea, before they are allowed to move:
    // that keeps grey roofs, roads and walls still.
    const mostlyGrey = greys > area * 0.6;
    keep.push(mostlyGrey ? edge && area > n * n * 0.28 : top ? area > n * n * 0.02 : area > n * n * 0.1);
  }
  for (let i = 0; i < n * n; i++) if (label[i] !== -1) m[i] = keep[label[i]!] ? Math.max(m[i]!, 0.9) : 0;
  // Areas marked to stay still for this photograph (a skyline, a tower) never move, whatever their colour.
  for (const [x0, y0, x1, y1] of still) {
    for (let y = Math.floor(y0! * n); y < Math.ceil(y1! * n); y++) for (let x = Math.floor(x0! * n); x < Math.ceil(x1! * n); x++) {
      if (x >= 0 && y >= 0 && x < n && y < n) m[y * n + x] = 0;
    }
  }
  // Soften the edges so nothing tears where water meets land.
  for (let pass = 0; pass < 7; pass++) {
    const out = new Float32Array(n * n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      let s = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) s += m[Math.min(n - 1, Math.max(0, y + dy)) * n + Math.min(n - 1, Math.max(0, x + dx))]!;
      // Keep the lowest neighbour's influence strong, so the moving area shrinks away from solid things.
      out[y * n + x] = Math.min(m[y * n + x]!, s / 9);
    }
    m = out;
  }
  return Uint8Array.from(m, (v) => Math.round(v * 255));
}

// Browsers allow only a limited number of WebGL pictures at once, so each one runs only while it is on screen.
const MAX_LIVE = 10;
const SPEED = 1.7;
let live = 0;

/** Per-photograph tuning: pace and reach relative to the site default, and whether it runs the other way. */
export type PhotoMotion = { speed?: number; strength?: number; reverse?: boolean; surge?: boolean; glide?: boolean;
  /** A car driving away along a road: where it starts and ends (fractions of the picture, from the top left) and its width at each end (fraction of the picture's height). */
  car?: { from: [number, number]; to: [number, number]; width: [number, number] };
  /** Boxes that must never move, as [left, top, right, bottom] fractions of the picture. */
  still?: number[][] };

// Settings for photographs the automatic rules cannot sort out on their own, wherever the photo appears.
// Keyed by the photo's file name on Guesty's image host. Boxes are [left, top, right, bottom] fractions of the photo.
const TUNED: Record<string, PhotoMotion> = {
  // Clouds and Mountains Lodge: the blue ridgelines would read as sky. Only the band of sky above them moves.
  "d55d3579-d037-4b-mv5iy": { glide: true, speed: 0.6, still: [[0, 0.075, 1, 1]] },
  // Inspiration Point pool: sky shows through the pines, so the sky and trees stay still and only the pool moves.
  // The blue chairs along both sides of the pool stay still too.
  "e65f2336-4483-4e-9iZxG": { still: [[0, 0, 1, 0.6], [0, 0.56, 0.22, 0.72], [0.68, 0.5, 1, 0.76]] },
};
const tunedFor = (src?: string | null) => (src ? TUNED[src.split("/").pop() ?? ""] : undefined);

export function LivingPhoto({ src, alt, className = "", eager = false, motion: given }: { src?: string | null; alt: string; className?: string; eager?: boolean; motion?: PhotoMotion }) {
  const motion = { ...tunedFor(src), ...given, still: [...(tunedFor(src)?.still ?? []), ...(given?.still ?? [])] };
  const pace = (motion?.speed ?? 1) * (motion?.reverse ? -1 : 1);
  const reach = motion?.strength ?? 1;
  const surge = motion?.surge ? 1 : 0;
  const glide = motion?.glide ? 1 : 0;
  const car = motion?.car;
  const stillKey = JSON.stringify(motion?.still ?? []);
  const carKey = car ? [...car.from, ...car.to, ...car.width].join(",") : "";
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  const [alive, setAlive] = useState(false);
  // Counts restarts: a released WebGL canvas cannot be reused, so each restart gets a fresh one.
  const [round, setRound] = useState(0);

  useEffect(() => {
    const box = boxRef.current;
    if (!src || reduce || !box) return;
    let stop: (() => void) | null = null;
    let wanted = false;
    let image: HTMLImageElement | null = null;
    let mask: Uint8Array | null | undefined;

    const begin = () => {
      const canvas = canvasRef.current;
      if (!wanted || stop || !canvas || !image || !mask || live >= MAX_LIVE) return;
      const img = image;
      const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
      if (!gl) return;
      // The replacement canvas may not be mounted yet straight after a stop; try again shortly.
      if (gl.isContextLost()) { setTimeout(begin, 150); return; }
      canvas.dataset.live = "1";
      const shader = (type: number, code: string) => { const sh = gl.createShader(type)!; gl.shaderSource(sh, code); gl.compileShader(sh); return sh; };
      const program = gl.createProgram()!;
      gl.attachShader(program, shader(gl.VERTEX_SHADER, VERT));
      gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(program, "p");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const texture = (unit: number) => {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        for (const [k, val] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]] as const) gl.texParameteri(gl.TEXTURE_2D, k, val);
      };
      try {
        texture(0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
        texture(1); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
        const side = Math.round(Math.sqrt(mask.length));
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, side, side, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, mask);
      } catch { return; }
      gl.uniform1i(gl.getUniformLocation(program, "img"), 0);
      gl.uniform1i(gl.getUniformLocation(program, "mask"), 1);
      const uSize = gl.getUniformLocation(program, "size"), uOffset = gl.getUniformLocation(program, "offset"), uT = gl.getUniformLocation(program, "t"), uAmp = gl.getUniformLocation(program, "amp"), uSurge = gl.getUniformLocation(program, "surge"), uGlide = gl.getUniformLocation(program, "glide"), uDbg = gl.getUniformLocation(program, "dbg");
      const nums = carKey ? carKey.split(",").map(Number) : null;
      gl.uniform1f(gl.getUniformLocation(program, "aspect"), img.naturalWidth / img.naturalHeight);
      gl.uniform4f(gl.getUniformLocation(program, "car"), nums?.[0] ?? 0, nums?.[1] ?? 0, nums?.[2] ?? 0, nums?.[3] ?? 0);
      gl.uniform2f(gl.getUniformLocation(program, "carSize"), nums?.[4] ?? 0, nums?.[5] ?? 0);
      let frame = 0, running = true;
      const draw = (now: number) => {
        if (!running) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const w = Math.max(1, Math.round(canvas.clientWidth * dpr)), hgt = Math.max(1, Math.round(canvas.clientHeight * dpr));
        if (canvas.width !== w || canvas.height !== hgt) { canvas.width = w; canvas.height = hgt; gl.viewport(0, 0, w, hgt); }
        // Same framing as object-fit: cover.
        const scale = Math.max(w / img.naturalWidth, hgt / img.naturalHeight);
        const sx = w / (img.naturalWidth * scale), sy = hgt / (img.naturalHeight * scale);
        gl.uniform2f(uSize, sx, sy);
        gl.uniform2f(uOffset, (1 - sx) / 2, (1 - sy) / 2);
        // Pace of the whole effect. Raise or lower this one number to speed everything up or slow it down.
        gl.uniform1f(uT, (now / 1000) * SPEED * pace);
        gl.uniform1f(uAmp, reach);
        gl.uniform1f(uSurge, surge);
        gl.uniform1f(uGlide, glide);
        gl.uniform1f(uDbg, DEBUG ? 1 : 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        frame = requestAnimationFrame(draw);
      };
      live++;
      frame = requestAnimationFrame(draw);
      setAlive(true);
      stop = () => { running = false; cancelAnimationFrame(frame); gl.getExtension("WEBGL_lose_context")?.loseContext(); live--; setAlive(false); setRound((r) => r + 1); stop = null; };
    };

    const watch = new IntersectionObserver((entries) => {
      // Several changes can arrive together during a fast scroll; the last one is the current state.
      wanted = Boolean(entries[entries.length - 1]?.isIntersecting);
      if (!wanted) { stop?.(); return; }
      if (image) { begin(); return; }
      // The picture is read once, the first time it comes near the screen.
      const loading = new Image();
      loading.crossOrigin = "anonymous";
      loading.decoding = "async";
      loading.onload = () => { image = loading; mask = fluidMask(loading, JSON.parse(stillKey) as number[][]); begin(); };
      loading.src = src;
      image = null;
    }, { rootMargin: "60px" });
    watch.observe(box);
    return () => { watch.disconnect(); stop?.(); };
  }, [src, reduce, pace, reach, surge, glide, carKey, stillKey]);

  return (
    <div ref={boxRef} className={`relative overflow-hidden ${className}`}>
      <Photo src={src} alt={alt} eager={eager} className="absolute inset-0 h-full w-full" />
      <canvas key={round} ref={canvasRef} aria-hidden="true" className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${alive ? "opacity-100" : "opacity-0"}`} />
    </div>
  );
}
