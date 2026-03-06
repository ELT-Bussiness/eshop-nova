"use client";

import React, { useRef, useMemo } from "react";
import { useFrame, extend } from "@react-three/fiber";
import { shaderMaterial } from "@react-three/drei";
import * as THREE from "three";

// ═══════════════════════════════════════════════════════════════════════════════
//  WAVE TERRAIN — ACT 1 : L'Océan Filiforme
//  Un océan de lignes ondulantes utilisant Simplex Noise pour créer
//  des vagues organiques avec le style cuivré/or d'EshopNova
// ═══════════════════════════════════════════════════════════════════════════════

// ── Simplex 3D Noise GLSL ──────────────────────────────────────────────────────
const simplexNoise3D = /* glsl */ `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) { 
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i); 
  vec4 p = permute(permute(permute( 
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0)) 
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3  ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`;

// ── Vertex Shader ──────────────────────────────────────────────────────────────
const vertexShader = /* glsl */ `
${simplexNoise3D}

uniform float uTime;
uniform float uWaveAmplitude;
uniform float uWaveFrequency;
uniform float uNoiseScale;
uniform float uScrollProgress;

varying vec2 vUv;
varying float vElevation;
varying float vDistortion;

void main() {
  vUv = uv;
  
  vec3 pos = position;
  
  // Multi-layered organic wave animation
  float noiseVal1 = snoise(vec3(pos.x * uNoiseScale, pos.y * uNoiseScale, uTime * 0.3));
  float noiseVal2 = snoise(vec3(pos.x * uNoiseScale * 2.0, pos.y * uNoiseScale * 2.0, uTime * 0.5 + 100.0));
  float noiseVal3 = snoise(vec3(pos.x * uNoiseScale * 0.5, pos.y * uNoiseScale * 0.5, uTime * 0.15 + 200.0));
  
  // Combine waves for organic movement
  float wave = sin(pos.x * uWaveFrequency + uTime * 0.8) * 0.5;
  wave += sin(pos.y * uWaveFrequency * 0.7 + uTime * 0.6) * 0.3;
  wave += cos((pos.x + pos.y) * uWaveFrequency * 0.5 + uTime * 0.4) * 0.2;
  
  // Final elevation with noise
  float elevation = wave * uWaveAmplitude;
  elevation += noiseVal1 * uWaveAmplitude * 0.8;
  elevation += noiseVal2 * uWaveAmplitude * 0.4;
  elevation += noiseVal3 * uWaveAmplitude * 1.2;
  
  // Fade effect based on scroll progress (terrain dissipates as user scrolls)
  float scrollFade = 1.0 - smoothstep(0.0, 0.3, uScrollProgress);
  elevation *= scrollFade;
  
  pos.z += elevation;
  
  vElevation = elevation;
  vDistortion = noiseVal1 + noiseVal2 * 0.5;
  
  vec4 modelPosition = modelMatrix * vec4(pos, 1.0);
  vec4 viewPosition = viewMatrix * modelPosition;
  vec4 projectedPosition = projectionMatrix * viewPosition;
  
  gl_Position = projectedPosition;
}
`;

// ── Fragment Shader (Wireframe Style) ──────────────────────────────────────────
const fragmentShader = /* glsl */ `
uniform float uTime;
uniform vec3 uColorAccent;
uniform vec3 uColorSecondary;
uniform float uOpacity;
uniform float uScrollProgress;

varying vec2 vUv;
varying float vElevation;
varying float vDistortion;

void main() {
  // Wireframe-style rendering using UV coordinates
  vec2 grid = abs(fract(vUv * 60.0 - 0.5) - 0.5) / fwidth(vUv * 60.0);
  float line = min(grid.x, grid.y);
  float wireframe = 1.0 - min(line, 1.0);
  
  // Add secondary grid for depth
  vec2 grid2 = abs(fract(vUv * 20.0 - 0.5) - 0.5) / fwidth(vUv * 20.0);
  float line2 = min(grid2.x, grid2.y);
  float wireframe2 = 1.0 - min(line2, 1.0);
  
  // Mix colors based on elevation and distortion
  float colorMix = smoothstep(-1.0, 1.0, vElevation * 2.0 + vDistortion * 0.3);
  vec3 color = mix(uColorSecondary, uColorAccent, colorMix);
  
  // Glow effect based on elevation
  float glow = smoothstep(0.0, 1.5, abs(vElevation)) * 0.5;
  color += uColorAccent * glow;
  
  // Combine wireframes
  float finalWire = wireframe * 0.8 + wireframe2 * 0.3;
  
  // Distance fade (horizon effect)
  float distanceFade = 1.0 - smoothstep(0.2, 0.9, vUv.y);
  distanceFade *= 1.0 - smoothstep(0.1, 0.8, 1.0 - vUv.y);
  
  // Radial fade from center
  vec2 center = vUv - 0.5;
  float radialFade = 1.0 - smoothstep(0.3, 0.7, length(center));
  
  // Scroll fade
  float scrollFade = 1.0 - smoothstep(0.0, 0.4, uScrollProgress);
  
  // Pulsing effect
  float pulse = sin(uTime * 2.0) * 0.1 + 0.9;
  
  float alpha = finalWire * distanceFade * radialFade * uOpacity * scrollFade * pulse;
  
  // Discard nearly transparent fragments for performance
  if (alpha < 0.01) discard;
  
  gl_FragColor = vec4(color, alpha);
}
`;

// ── Custom Shader Material ─────────────────────────────────────────────────────
const WaveTerrainMaterial = shaderMaterial(
  {
    uTime: 0,
    uWaveAmplitude: 1.2,
    uWaveFrequency: 0.8,
    uNoiseScale: 0.15,
    uColorAccent: new THREE.Color("#b87333"),      // Cuivré/or EshopNova
    uColorSecondary: new THREE.Color("#f0ece6"),   // Texte clair
    uOpacity: 0.65,
    uScrollProgress: 0,
  },
  vertexShader,
  fragmentShader
);

extend({ WaveTerrainMaterial });

// TypeScript declaration for the custom shader material
/* eslint-disable @typescript-eslint/no-explicit-any */
declare module "@react-three/fiber" {
  interface ThreeElements {
    waveTerrainMaterial: any;
  }
}
/* eslint-enable @typescript-eslint/no-explicit-any */

// ── Props Interface ────────────────────────────────────────────────────────────
interface WaveTerrainProps {
  scrollProgress?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}

// ── Main Component ─────────────────────────────────────────────────────────────
export default function WaveTerrain({
  scrollProgress = 0,
  position = [0, -3, -15],
  rotation = [-Math.PI * 0.35, 0, 0],
  scale = 1,
}: WaveTerrainProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const materialRef = useRef<THREE.ShaderMaterial>(null!);

  // Create highly subdivided plane for smooth waves
  const geometry = useMemo(() => {
    return new THREE.PlaneGeometry(50, 50, 256, 256);
  }, []);

  // Animation loop
  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      materialRef.current.uniforms.uScrollProgress.value = scrollProgress;
    }
    
    // Subtle mesh rotation for organic feel
    if (meshRef.current) {
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.1) * 0.02;
    }
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      position={position}
      rotation={rotation}
      scale={scale}
    >
      <waveTerrainMaterial
        ref={materialRef}
        transparent
        side={THREE.DoubleSide}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

// ── Secondary Component: Floating Grid Lines ──────────────────────────────────
export function FloatingGridLines({
  scrollProgress = 0,
  count = 40,
}: {
  scrollProgress?: number;
  count?: number;
}) {
  const groupRef = useRef<THREE.Group>(null!);

  const lines = useMemo(() => {
    const linesArray: { position: [number, number, number]; rotation: [number, number, number]; length: number; delay: number }[] = [];
    
    // Seed-based pseudo-random for stability
    const seededRandom = (seed: number) => {
      const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
      return x - Math.floor(x);
    };
    
    for (let i = 0; i < count; i++) {
      linesArray.push({
        position: [
          (seededRandom(i * 9 + 1) - 0.5) * 40,
          (seededRandom(i * 9 + 2) - 0.5) * 20,
          (seededRandom(i * 9 + 3) - 0.5) * 30 - 15,
        ],
        rotation: [
          seededRandom(i * 9 + 4) * Math.PI,
          seededRandom(i * 9 + 5) * Math.PI,
          seededRandom(i * 9 + 6) * Math.PI,
        ],
        length: 2 + seededRandom(i * 9 + 7) * 4,
        delay: seededRandom(i * 9 + 8) * Math.PI * 2,
      });
    }
    
    return linesArray;
  }, [count]);

  useFrame((state) => {
    if (!groupRef.current) return;
    
    const t = state.clock.elapsedTime;
    
    groupRef.current.children.forEach((child, i) => {
      const line = lines[i];
      const mesh = child as THREE.Line;
      
      // Floating animation
      mesh.position.y = line.position[1] + Math.sin(t * 0.5 + line.delay) * 0.5;
      mesh.rotation.z = line.rotation[2] + t * 0.1;
      
      // Fade based on scroll
      const material = mesh.material as THREE.LineBasicMaterial;
      material.opacity = (1 - scrollProgress * 2) * 0.3;
    });
  });

  return (
    <group ref={groupRef}>
      {lines.map((line, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[
                new Float32Array([0, 0, 0, line.length, 0, 0]),
                3,
              ]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color="#b87333"
            transparent
            opacity={0.3}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </line>
      ))}
    </group>
  );
}

// ── Ambient Particles ──────────────────────────────────────────────────────────
export function AmbientParticles({
  scrollProgress = 0,
  count = 500,
}: {
  scrollProgress?: number;
  count?: number;
}) {
  const pointsRef = useRef<THREE.Points>(null!);

  const { positions, delays } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const del = new Float32Array(count);

    // Seed-based pseudo-random for stability
    const seededRandom = (seed: number) => {
      const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
      return x - Math.floor(x);
    };

    for (let i = 0; i < count; i++) {
      // Distribute in a large volume using seeded random
      pos[i * 3] = (seededRandom(i * 3 + 1) - 0.5) * 60;
      pos[i * 3 + 1] = (seededRandom(i * 3 + 2) - 0.5) * 40;
      pos[i * 3 + 2] = seededRandom(i * 3 + 3) * -50;
      
      del[i] = seededRandom(i * 7) * Math.PI * 2;
    }

    return { positions: pos, delays: del };
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    
    const t = state.clock.elapsedTime;
    const pos = pointsRef.current.geometry.attributes.position.array as Float32Array;
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Subtle floating movement
      pos[i3 + 1] += Math.sin(t * 0.3 + delays[i]) * 0.002;
      pos[i3] += Math.cos(t * 0.2 + delays[i]) * 0.001;
    }
    
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    
    // Fade based on scroll
    const material = pointsRef.current.material as THREE.PointsMaterial;
    material.opacity = Math.max(0, 0.6 - scrollProgress * 1.5);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#b87333"
        size={0.05}
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
