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
const FRAG = `
precision mediump float;
varying vec2 v;
uniform sampler2D img, mask;
uniform vec2 size, offset;
uniform float t;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y); }
float fbm(vec2 p){ return 0.5 * n(p) + 0.3 * n(p * 2.1 + 3.7) + 0.2 * n(p * 4.3 + 9.1); }
void main(){
  vec2 uv = offset + vec2(v.x, 1.0 - v.y) * size;
  float m = texture2D(mask, uv).r;
  float sky = 1.0 - smoothstep(0.34, 0.58, uv.y);
  // Sky: clouds slide and reshape slowly.
  vec2 a = uv * 2.6 + vec2(t * 0.035, 0.0);
  vec2 drift = vec2(fbm(a) - 0.5, fbm(a + 11.3) - 0.5) * vec2(0.016, 0.007);
  // Water: short ripples travelling across, finer toward the horizon.
  vec2 b = vec2(uv.x * 22.0 + t * 0.55, uv.y * 70.0 - t * 0.8);
  vec2 ripple = vec2(n(b) - 0.5, n(b + 5.2) - 0.5) * vec2(0.0075, 0.0035);
  ripple += vec2(fbm(uv * 5.0 + vec2(t * 0.12, t * 0.05)) - 0.5, 0.0) * 0.006;
  vec2 d = mix(ripple, drift, sky) * m;
  vec3 c = texture2D(img, clamp(uv + d, 0.0, 1.0)).rgb;
  // Light catching the water.
  float glint = pow(n(vec2(uv.x * 90.0 + t * 1.3, uv.y * 240.0 - t * 1.9)), 9.0);
  c += glint * 0.22 * m * (1.0 - sky);
  gl_FragColor = vec4(c, 1.0);
}`;

/** Marks the parts of a picture that are water or open sky, on a coarse grid. */
function fluidMask(image: HTMLImageElement, n = 72): Uint8Array | null {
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
    const blue = b > r + 10 && b > g - 14;
    // Smooth, bright areas in the upper half are sky even when they are not blue (sunsets, overcast).
    const rough = Math.abs(lum - (at(x + 1, y, 0) + at(x + 1, y, 1) + at(x + 1, y, 2)) / 3) + Math.abs(lum - (at(x, y + 1, 0) + at(x, y + 1, 1) + at(x, y + 1, 2)) / 3);
    const openSky = y < n * 0.5 && lum > 105 && rough < 9;
    m[y * n + x] = blue ? 1 : openSky ? 0.85 : 0;
  }
  // Soften the edges so nothing tears where water meets land.
  for (let pass = 0; pass < 3; pass++) {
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

export function LivingPhoto({ src, alt, className = "", eager = false }: { src?: string | null; alt: string; className?: string; eager?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  const [alive, setAlive] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!src || reduce || !canvas) return;
    let stopped = false, frame = 0, visible = false;
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.decoding = "async";
    let cleanup = () => {};
    image.onload = () => {
      if (stopped) return;
      const mask = fluidMask(image);
      const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
      if (!mask || !gl) return;
      const shader = (type: number, code: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); return s; };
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
        texture(0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
        texture(1); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
        const side = Math.round(Math.sqrt(mask.length));
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, side, side, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, mask);
      } catch { return; }
      gl.uniform1i(gl.getUniformLocation(program, "img"), 0);
      gl.uniform1i(gl.getUniformLocation(program, "mask"), 1);
      const uSize = gl.getUniformLocation(program, "size"), uOffset = gl.getUniformLocation(program, "offset"), uT = gl.getUniformLocation(program, "t");

      const fit = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const w = Math.max(1, Math.round(canvas.clientWidth * dpr)), hgt = Math.max(1, Math.round(canvas.clientHeight * dpr));
        if (canvas.width !== w || canvas.height !== hgt) { canvas.width = w; canvas.height = hgt; gl.viewport(0, 0, w, hgt); }
        // Same framing as object-fit: cover.
        const scale = Math.max(w / image.naturalWidth, hgt / image.naturalHeight);
        const sx = w / (image.naturalWidth * scale), sy = hgt / (image.naturalHeight * scale);
        gl.uniform2f(uSize, sx, sy);
        gl.uniform2f(uOffset, (1 - sx) / 2, (1 - sy) / 2);
      };
      const start = performance.now();
      const draw = (now: number) => {
        if (stopped || !visible) { frame = 0; return; }
        fit();
        gl.uniform1f(uT, (now - start) / 1000);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        frame = requestAnimationFrame(draw);
      };
      // Only animate while the picture is on screen.
      const watch = new IntersectionObserver(([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        if (visible && !frame) frame = requestAnimationFrame(draw);
      }, { rootMargin: "100px" });
      watch.observe(canvas);
      setAlive(true);
      cleanup = () => { watch.disconnect(); cancelAnimationFrame(frame); gl.getExtension("WEBGL_lose_context")?.loseContext(); };
    };
    image.src = src;
    return () => { stopped = true; cleanup(); setAlive(false); };
  }, [src, reduce]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Photo src={src} alt={alt} eager={eager} className="absolute inset-0 h-full w-full" />
      <canvas ref={canvasRef} aria-hidden="true" className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${alive ? "opacity-100" : "opacity-0"}`} />
    </div>
  );
}
