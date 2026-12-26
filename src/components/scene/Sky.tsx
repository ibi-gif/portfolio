"use client";

import { useEffect, useRef } from "react";
import { KEYFRAMES, SCENE_ORDER, blendScenes, type Scene } from "./scenes";

/**
 * Fixed, full-screen scenery drawn with a small WebGL shader: sky, sun or
 * moon, clouds, stars, a distant skyline, the sea and (for Education) the
 * Margalla hills. As the page scrolls, the scene blends from one section's
 * look to the next. Without WebGL the CSS gradient on `.sky` stays visible.
 */
export function Sky() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, premultipliedAlpha: false });
    if (!gl) return;

    const program = createProgram(gl, VERTEX, FRAGMENT);
    if (!program) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(program, name);
    const loc = {
      res: u("uRes"),
      time: u("uTime"),
      top: u("uTop"),
      mid: u("uMid"),
      hor: u("uHor"),
      sea: u("uSea"),
      seaHi: u("uSeaHi"),
      sun: u("uSun"),
      sunCol: u("uSunCol"),
      glow: u("uGlow"),
      stars: u("uStars"),
      clouds: u("uClouds"),
      cloudCol: u("uCloudCol"),
      city: u("uCity"),
      lights: u("uLights"),
      land: u("uLand"),
      landCol: u("uLandCol"),
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let anchors: number[] = [];
    let raf = 0;
    let lastDraw = 0;
    const start = performance.now();

    const measure = () => {
      anchors = SCENE_ORDER.map((id) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : Number.NaN;
      });
    };

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.75;
      const w = Math.max(1, Math.round(canvas.clientWidth * scale));
      const h = Math.max(1, Math.round(canvas.clientHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      measure();
    };

    const currentScene = (): Scene => {
      const probe = window.scrollY + window.innerHeight * 0.4;
      const points = SCENE_ORDER.map((id, i) => ({ id, y: i === 0 ? 0 : anchors[i] })).filter(
        (p) => !Number.isNaN(p.y)
      );
      if (points.length === 0) return KEYFRAMES.home;
      if (probe <= points[0].y) return KEYFRAMES[points[0].id];
      for (let i = 0; i < points.length - 1; i++) {
        const a = points[i];
        const b = points[i + 1];
        if (probe < b.y) {
          const f = (probe - a.y) / Math.max(1, b.y - a.y);
          // Hold each section's look for most of its length, then blend.
          const eased = smoothstep(0.7, 1, f);
          return blendScenes(KEYFRAMES[a.id], KEYFRAMES[b.id], eased);
        }
      }
      return KEYFRAMES[points[points.length - 1].id];
    };

    const draw = (now: number) => {
      const s = currentScene();
      gl.uniform2f(loc.res, canvas.width, canvas.height);
      gl.uniform1f(loc.time, reduceMotion ? 0 : (now - start) / 1000);
      gl.uniform3fv(loc.top, s.top);
      gl.uniform3fv(loc.mid, s.mid);
      gl.uniform3fv(loc.hor, s.hor);
      gl.uniform3fv(loc.sea, s.sea);
      gl.uniform3fv(loc.seaHi, s.seaHi);
      gl.uniform3fv(loc.sun, s.sun);
      gl.uniform3fv(loc.sunCol, s.sunCol);
      gl.uniform1f(loc.glow, s.glow);
      gl.uniform1f(loc.stars, s.stars);
      gl.uniform1f(loc.clouds, s.clouds);
      gl.uniform3fv(loc.cloudCol, s.cloudCol);
      gl.uniform3fv(loc.city, s.city);
      gl.uniform1f(loc.lights, s.lights);
      gl.uniform1f(loc.land, s.land);
      gl.uniform3fv(loc.landCol, s.landCol);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      // ~30 fps is plenty for slow clouds and water.
      if (now - lastDraw > 32) {
        draw(now);
        lastDraw = now;
      }
      raf = requestAnimationFrame(loop);
    };

    const onScroll = () => {
      if (reduceMotion) draw(performance.now());
    };

    resize();
    draw(performance.now());
    canvas.setAttribute("data-on", "");

    const observer = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    observer.observe(document.body);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!reduceMotion) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="sky" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}

function smoothstep(a: number, b: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

function createProgram(gl: WebGLRenderingContext, vs: string, fs: string) {
  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(shader));
      return null;
    }
    return shader;
  };
  const v = compile(gl.VERTEX_SHADER, vs);
  const f = compile(gl.FRAGMENT_SHADER, fs);
  if (!v || !f) return null;
  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, v);
  gl.attachShader(program, f);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program));
    return null;
  }
  return program;
}

const VERTEX = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAGMENT = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uTop, uMid, uHor, uSea, uSeaHi, uSunCol, uCloudCol, uCity, uLandCol;
uniform vec3 uSun;          // x, y (0..1 from bottom-left), radius (in screen heights)
uniform float uGlow, uStars, uClouds, uLights, uLand;

const float H = 0.31;       // horizon height

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

vec3 sky(vec2 uv, float asp) {
  float t = clamp((uv.y - H) / (1.0 - H), 0.0, 1.0);
  vec3 c = mix(uHor, uMid, smoothstep(0.0, 0.38, t));
  c = mix(c, uTop, smoothstep(0.32, 1.0, t));

  vec2 d = vec2((uv.x - uSun.x) * asp, uv.y - uSun.y);
  float r = length(d);
  c += uSunCol * uGlow * (0.32 * exp(-r * 2.6) + 0.3 * exp(-r * 11.0));
  // warm band along the horizon under a low sun
  c += uSunCol * uGlow * 0.35 * exp(-abs(uv.y - H) * 18.0) * exp(-abs(d.x) * 1.4) * smoothstep(0.25, 0.0, uSun.y - H);

  if (uStars > 0.001) {
    vec2 g = vec2(uv.x * asp, uv.y) * 220.0;
    vec2 id = floor(g);
    float h = hash(id);
    vec2 off = vec2(hash(id + 3.1), hash(id + 7.7)) - 0.5;
    float star = step(0.982, h) * smoothstep(0.16, 0.0, length(fract(g) - 0.5 - off * 0.6));
    float tw = 0.55 + 0.45 * sin(uTime * 1.7 + h * 60.0);
    c += vec3(star * tw * uStars * smoothstep(0.02, 0.2, t));
  }

  if (uClouds > 0.001) {
    vec2 p = vec2(uv.x * asp * 1.3 + uTime * 0.006, uv.y * 5.5);
    float n = fbm(p + vec2(fbm(p * 0.6) * 1.5, 0.0));
    float band = smoothstep(0.03, 0.2, t) * (1.0 - 0.6 * smoothstep(0.55, 1.0, t));
    float cl = smoothstep(0.52, 0.86, n) * band * uClouds;
    c = mix(c, uCloudCol, cl * 0.8);
  }

  float rad = uSun.z * clamp(asp, 0.6, 1.0);   // smaller sun on tall phone screens
  float disc = smoothstep(rad, rad * 0.9, r);
  c = mix(c, uSunCol, disc * step(0.001, uSun.z));
  return c;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float asp = uRes.x / uRes.y;
  vec3 col;

  if (uv.y >= H) {
    col = sky(uv, asp);

    // distant skyline
    float bx = floor(uv.x * asp * 95.0);
    float bh = hash(vec2(bx, 7.0));
    float height = bh > 0.3 ? 0.004 + 0.016 * hash(vec2(bx, 3.0)) * hash(vec2(floor(uv.x * asp * 14.0), 1.0)) : 0.0018;
    if (uv.y < H + height) {
      vec3 city = mix(uCity, uHor, 0.25);
      float win = step(0.93, hash(floor(vec2(uv.x * asp * 520.0, uv.y * 900.0))));
      col = city + vec3(1.0, 0.82, 0.5) * win * uLights * 0.9;
    }
    // haze just above the horizon
    col = mix(col, uHor, 0.35 * exp(-(uv.y - H) * 60.0));
  } else {
    float depth = (H - uv.y) / H;                 // 0 at horizon, 1 at bottom
    float z = 1.0 / (H - uv.y + 0.035);
    vec2 w = vec2((uv.x - 0.5) * asp * z * 1.6, z * 2.2 + uTime * 0.35);
    float wave = fbm(w * vec2(0.9, 2.4));
    float fine = noise(w * vec2(3.0, 9.0) + uTime * 0.6);

    vec3 c = mix(mix(uHor, uSea, 0.45), uSea, smoothstep(0.0, 0.55, depth));
    c *= 0.88 + 0.24 * wave;
    float glint = smoothstep(0.62, 0.9, wave * 0.6 + fine * 0.5);
    c = mix(c, uSeaHi, glint * (0.25 + 0.35 * depth));

    // sun / moon path on the water
    float spread = 0.025 + depth * 0.16;
    float path = exp(-pow((uv.x - uSun.x) * asp / spread, 2.0)) * step(0.001, uSun.z);
    c += uSunCol * uGlow * path * smoothstep(0.45, 0.85, fine + wave * 0.4) * 0.9;

    // city lights reflected near the horizon
    float lx = step(0.9, hash(vec2(floor(uv.x * asp * 140.0), 2.0)));
    c += vec3(1.0, 0.8, 0.45) * lx * uLights * smoothstep(0.18, 0.0, depth) * step(0.55, fine) * 0.6;

    c = mix(c, uHor, 0.3 * exp(-depth * 30.0));
    col = c;
  }

  // Margalla hills, layered from far to near (Education)
  if (uLand > 0.001) {
    float rise = (1.0 - uLand) * 0.2;
    float show = smoothstep(0.0, 0.6, uLand);
    for (int i = 0; i < 3; i++) {
      float k = float(i);
      float baseY = mix(H + 0.07, 0.17, k / 2.0) - rise;
      float amp = mix(0.17, 0.13, k / 2.0);
      float ridge = baseY + amp * (fbm(vec2(uv.x * asp * (1.6 + k * 0.6) + k * 13.0, k * 3.0)) - 0.42);
      if (uv.y < ridge) {
        vec3 layer = mix(mix(uLandCol, uHor, 0.55), uLandCol * 0.62, k / 2.0);
        float shade = 0.82 + 0.18 * smoothstep(ridge - 0.25, ridge, uv.y);
        float lit = uGlow * 0.25 * exp(-abs(uv.x - uSun.x) * asp * 1.2) * smoothstep(ridge - 0.08, ridge, uv.y);
        col = mix(col, layer * shade + uSunCol * lit, show);
      }
    }
  }

  // gentle vignette and film grain to avoid banding
  vec2 q = uv - 0.5;
  col *= 1.0 - 0.18 * dot(q, q);
  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}
`;
