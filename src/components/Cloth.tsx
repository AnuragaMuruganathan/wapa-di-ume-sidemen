"use client";
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { CLOTHS } from "@/data";

/* A hanging songket: real photograph, moving folds, thread-level shading and a weft-by-weft change of image. */
const vert = /* glsl */ `
uniform float uTime; uniform vec2 uPointer; uniform float uGust;
varying vec2 vUv; varying vec3 vN; varying vec3 vV;
float folds(vec2 p){
  float hang = 1.0 - uv.y;
  float loose = 0.22 + 0.78 * smoothstep(0.0, 1.0, hang);
  float t = uTime;
  float d = 0.060 * sin(p.x * 3.1 + t * 0.55 + p.y * 0.5);
  d += 0.042 * sin(p.x * 6.7 - t * 0.8 + p.y * 1.1);
  d += 0.015 * sin(p.x * 13.0 + t * 1.2 - p.y * 2.0);
  d += 0.020 * sin(p.y * 3.4 - t * 1.0 + p.x);
  vec2 q = p - uPointer;
  d += uGust * 0.16 * exp(-dot(q, q) * 2.6) * loose;
  return d * loose;
}
void main(){
  vUv = uv;
  vec3 p = position;
  float e = 0.012;
  float z = folds(p.xy);
  float zx = folds(p.xy + vec2(e, 0.0));
  float zy = folds(p.xy + vec2(0.0, e));
  vec3 n = normalize(vec3(-(zx - z) / e, -(zy - z) / e, 1.0));
  p.z += z;
  p.x *= 1.0 - 0.018 * (1.0 - uv.y);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vN = normalize(normalMatrix * n);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const frag = /* glsl */ `
precision highp float;
uniform sampler2D uA; uniform sampler2D uB; uniform float uMix; uniform float uTall;
varying vec2 vUv; varying vec3 vN; varying vec3 vV;
float hash(float n){ return fract(sin(n * 91.345) * 47453.5453); }
float motif(vec2 q){
  vec2 c = fract(q) - 0.5;
  float d = abs(c.x) + abs(c.y);
  float a = step(d, 0.46) - step(d, 0.34);
  a += step(d, 0.2) - step(d, 0.09);
  return clamp(a, 0.0, 1.0);
}
void main(){
  const float FR = 0.045;
  float y = vUv.y;
  float warp = vUv.x * 210.0;
  if (y < FR) {
    float id = floor(warp);
    float len = FR * (0.12 + 0.35 * hash(id));
    float gap = abs(fract(warp) - 0.5);
    if (gap > 0.30 || y < len) discard;
  }
  /* the photograph changes one weft at a time, shuttles alternating direction */
  float row = floor(y * 96.0);
  float dir = mod(row, 2.0);
  float x = mix(vUv.x, 1.0 - vUv.x, dir);
  float gate = uMix * 1.6 - hash(row) * 0.5 - 0.02;
  float woven = 1.0 - smoothstep(gate - 0.03, gate, x);
  float lead = smoothstep(gate - 0.10, gate - 0.03, x) * woven;
  vec2 puv = vec2((vUv.x - 0.5) / uTall + 0.5, clamp((y - 0.115) / 0.82, 0.0, 1.0));
  vec3 photo = mix(texture2D(uA, puv).rgb, texture2D(uB, puv).rgb, woven);
  photo = mix(photo, vec3(0.62, 0.43, 0.16), lead * 0.75);

  /* songket border at head and foot */
  float foot = step(y, 0.115);
  float headB = step(0.935, y);
  float band = max(foot, headB);
  vec3 ground = vec3(0.012, 0.105, 0.045);
  vec3 gold = vec3(0.56, 0.36, 0.11);
  vec2 mq = foot > 0.5 ? vec2(vUv.x * 30.0, (y - FR) / 0.07) : vec2(vUv.x * 32.0, (y - 0.935) / 0.065);
  float m = motif(mq);
  float ribs = 0.72 + 0.28 * sin(vUv.x * 1500.0);
  vec3 border = mix(ground, gold * ribs, m);
  if (y < FR) border = mix(ground, gold, step(0.5, hash(floor(warp) + 3.0)));
  vec3 base = mix(photo, border, band);

  /* thread relief, faded where it would alias */
  vec2 tc = vUv * vec2(420.0, 280.0);
  float aa = 1.0 - smoothstep(0.35, 0.9, max(fwidth(tc.x), fwidth(tc.y)));
  float over = mod(floor(tc.x) + floor(tc.y), 2.0);
  float th = mix(sin(fract(tc.x) * 3.1416), sin(fract(tc.y) * 3.1416), over);
  base *= 1.0 - aa * 0.20 * (1.0 - th);

  vec3 N = normalize(vN);
  vec3 L = normalize(vec3(-0.55, 0.55, 0.85));
  float dif = clamp(dot(N, L) * 0.5 + 0.5, 0.0, 1.0);
  float light = mix(0.22, 1.34, pow(dif, 2.5));
  vec3 H = normalize(L + normalize(vV));
  float sheen = pow(clamp(dot(N, H), 0.0, 1.0), 26.0);
  vec3 col = base * light + sheen * mix(vec3(0.035), gold * 0.75, band * m);
  float edge = smoothstep(0.0, 0.004, vUv.x) * smoothstep(0.0, 0.004, 1.0 - vUv.x);
  gl_FragColor = vec4(col, edge);
  #include <colorspace_fragment>
}`;

const shadowVert = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";
const shadowFrag = /* glsl */ `
varying vec2 vUv;
void main(){
  vec2 d = smoothstep(vec2(0.0), vec2(0.16, 0.2), vUv) * smoothstep(vec2(0.0), vec2(0.16, 0.2), 1.0 - vUv);
  gl_FragColor = vec4(0.10, 0.07, 0.03, d.x * d.y * 0.26);
}`;

function Fabric({ index, onReady, still }: { index: number; onReady: () => void; still: boolean }) {
  const { viewport, invalidate, gl } = useThree();
  const group = useRef<THREE.Group>(null);
  const textures = useRef<(THREE.Texture | undefined)[]>([]);
  const shown = useRef(0);
  const gust = useRef({ v: 0, x: 0, y: 0 });
  const mat = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uA: { value: null as THREE.Texture | null },
      uB: { value: null as THREE.Texture | null },
      uMix: { value: 0 },
      uTall: { value: 1 },
      uTime: { value: 2 },
      uPointer: { value: new THREE.Vector2() },
      uGust: { value: 0 },
    }),
    []
  );

  const load = useMemo(() => {
    const loader = new THREE.TextureLoader();
    return (i: number) =>
      textures.current[i]
        ? Promise.resolve(textures.current[i]!)
        : loader.loadAsync(CLOTHS[i].src).then((t) => {
            t.colorSpace = THREE.SRGBColorSpace;
            t.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
            textures.current[i] = t;
            return t;
          });
  }, [gl]);

  useEffect(() => {
    let live = true;
    let idle: ReturnType<typeof setTimeout>;
    load(0).then((t) => {
      const u = mat.current?.uniforms;
      if (!live || !u) return;
      u.uA.value = t;
      u.uB.value = t;
      invalidate();
      onReady();
      idle = setTimeout(() => CLOTHS.forEach((_, i) => { if (i) load(i); }), 1800);
    });
    return () => { live = false; clearTimeout(idle); };
  }, [load, invalidate, onReady]);

  useEffect(() => {
    if (shown.current === index) return;
    let live = true;
    load(index).then((t) => {
      const u = mat.current?.uniforms;
      if (!live || !u) return;
      gsap.killTweensOf(u.uMix);
      if (u.uMix.value > 0.5) u.uA.value = u.uB.value;
      u.uB.value = t;
      shown.current = index;
      gsap.fromTo(u.uMix, { value: 0 }, {
        value: 1,
        duration: still ? 0.01 : 1.7,
        ease: "power1.inOut",
        onUpdate: () => invalidate(),
        onComplete: () => { u.uA.value = t; u.uMix.value = 0; invalidate(); },
      });
    });
    return () => { live = false; };
  }, [index, load, invalidate, still]);

  useFrame(({ pointer }, dt) => {
    const u = mat.current?.uniforms;
    if (!u || still) return;
    const d = Math.min(dt, 0.05);
    u.uTime.value += d * 1.15;
    const g = gust.current;
    const speed = Math.hypot(pointer.x - g.x, pointer.y - g.y);
    g.x += (pointer.x - g.x) * Math.min(1, d * 5);
    g.y += (pointer.y - g.y) * Math.min(1, d * 5);
    g.v += (Math.min(1.5, speed * 5) - g.v) * Math.min(1, d * 4);
    u.uGust.value = g.v;
    u.uPointer.value.set(g.x * 1.6, g.y * 1.1);
    if (group.current) {
      group.current.rotation.y = -0.13 + g.x * 0.09;
      group.current.rotation.x = -g.y * 0.035;
    }
  });

  const s = Math.min(viewport.width / 3.6, viewport.height / 2.42);
  /* portrait screens get a longer cloth; the photograph is cropped, never stretched */
  const tall = Math.min(1.45, Math.max(1, viewport.height / 2.5 / s));
  useEffect(() => {
    if (mat.current) mat.current.uniforms.uTall.value = tall;
    invalidate();
  }, [tall, invalidate]);

  return (
    <group ref={group} scale={[s, s * tall, s]} rotation={[0, -0.13, 0]}>
      <mesh position={[0.06, -0.1, -0.2]}>
        <planeGeometry args={[3.36, 2.5]} />
        <shaderMaterial transparent depthWrite={false} vertexShader={shadowVert} fragmentShader={shadowFrag} />
      </mesh>
      <mesh position={[0, -0.02, 0]}>
        <planeGeometry args={[3, 2.2, 150, 90]} />
        <shaderMaterial ref={mat} vertexShader={vert} fragmentShader={frag} uniforms={uniforms} transparent side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 1.085, 0.02]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.027, 0.03, 3.2, 20]} />
        <meshStandardMaterial color="#4a3018" roughness={0.55} />
      </mesh>
    </group>
  );
}

export default function Cloth({ index, active, still, onReady }: {
  index: number; active: boolean; still: boolean; onReady: () => void;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active && !still ? "always" : "demand"}
      camera={{ fov: 28, position: [0, 0, 6] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[-3, 4, 5]} intensity={2.6} />
      <Fabric index={index} onReady={onReady} still={still} />
    </Canvas>
  );
}
