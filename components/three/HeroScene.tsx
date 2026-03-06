/* eslint-disable react-hooks/purity */
"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame, extend } from "@react-three/fiber";
import { shaderMaterial } from "@react-three/drei";
import * as THREE from "three";

// ── Particle Network ──────────────────────────────────────────────────────────
function ParticleNetwork() {
  const pointsRef = useRef<THREE.Points>(null!);
  const count = 3000;

  const { positions, colors, velocities } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const c1 = new THREE.Color("#b87333");
    const c2 = new THREE.Color("#f0ece6");
    const palette = [c1, c2];
    for (let i = 0; i < count; i++) {
      const r = 12 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      vel[i * 3] = (Math.random() - 0.5) * 0.003;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.003;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.003;
      const c = palette[Math.floor(Math.random() * palette.length)].clone();
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col, velocities: vel };
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y = t * 0.04;
    pointsRef.current.rotation.x = Math.sin(t * 0.02) * 0.15;

    const pos = pointsRef.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3] += velocities[i3];
      pos[i3 + 1] += velocities[i3 + 1] + Math.sin(t * 0.5 + i * 0.01) * 0.001;
      pos[i3 + 2] += velocities[i3 + 2];
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.75}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// ── Ring Geometry ──────────────────────────────────────────────────────────────
function EnergyRing({
  radius,
  thickness,
  color,
  speed,
  tilt,
}: {
  radius: number;
  thickness: number;
  color: string;
  speed: number;
  tilt: [number, number, number];
}) {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.z = state.clock.elapsedTime * speed;
    meshRef.current.rotation.x = tilt[0] + Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
  });

  return (
    <mesh ref={meshRef} rotation={tilt}>
      <torusGeometry args={[radius, thickness, 2, 80]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.15}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

// ── Core Sphere ────────────────────────────────────────────────────────────────
function CoreSphere() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const glowRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.2;
      meshRef.current.rotation.z = t * 0.1;
    }
    if (glowRef.current) {
      const pulse = 1 + Math.sin(t * 1.5) * 0.08;
      glowRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group>
      {/* Inner core */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.2, 4]} />
        <meshBasicMaterial
          color="#b87333"
          transparent
          opacity={0.12}
          wireframe
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      {/* Glow */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[1.8, 32, 32]} />
        <meshBasicMaterial
          color="#b87333"
          transparent
          opacity={0.04}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

// ── Orbiting Nodes ─────────────────────────────────────────────────────────────
function OrbitingNodes() {
  const groupRef = useRef<THREE.Group>(null!);
  const nodes = useMemo(() =>
    Array.from({ length: 6 }, (_, i) => ({
      angle: (i / 6) * Math.PI * 2,
      radius: 4 + (i % 3) * 0.8,
      height: (Math.random() - 0.5) * 2,
      color: i % 2 === 0 ? "#b87333" : "#f0ece6",
      speed: 0.4 + i * 0.05,
    })), []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, i) => {
      const n = nodes[i];
      child.position.x = Math.cos(t * n.speed + n.angle) * n.radius;
      child.position.z = Math.sin(t * n.speed + n.angle) * n.radius;
      child.position.y = n.height + Math.sin(t * 0.8 + i) * 0.4;
    });
  });

  return (
    <group ref={groupRef}>
      {nodes.map((n, i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.12, 12, 12]} />
          <meshBasicMaterial
            color={n.color}
            transparent
            opacity={0.9}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

// ── Scene ─────────────────────────────────────────────────────────────────────
function Scene() {
  return (
    <>
      <color attach="background" args={["#080808"]} />
      <ambientLight intensity={0.5} />
      <ParticleNetwork />
      <CoreSphere />
      <OrbitingNodes />
      <EnergyRing radius={3} thickness={0.015} color="#b87333" speed={0.4} tilt={[Math.PI / 4, 0, 0]} />
      <EnergyRing radius={4.5} thickness={0.01} color="#b87333" speed={-0.25} tilt={[Math.PI / 6, Math.PI / 5, 0]} />
      <EnergyRing radius={6} thickness={0.008} color="#b87333" speed={0.18} tilt={[Math.PI / 2.5, Math.PI / 4, 0]} />
    </>
  );
}

// ── Export ────────────────────────────────────────────────────────────────────
export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 14], fov: 60 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
      }}
      dpr={[1, 1.5]}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <Scene />
    </Canvas>
  );
}


function ParticleField() {
  const meshRef = useRef<THREE.Points>(null!);
  const count = 2000;

  const positions = React.useMemo(() => {
   
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // eslint-disable-next-line react-hooks/purity
      pos[i * 3] = (Math.random() - 0.5) * 20;
      // eslint-disable-next-line react-hooks/purity
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, []);

  const colors = React.useMemo(() => {
    
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color("#b87333");
    const c2 = new THREE.Color("#f0ece6");
    for (let i = 0; i < count; i++) {
      const t = Math.random();
      const c = c1.clone().lerp(c2, t);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return col;
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.02;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.03;

      const positions = meshRef.current.geometry.attributes.position
        .array as Float32Array;
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        positions[i3 + 1] +=
          Math.sin(state.clock.elapsedTime * 0.5 + i * 0.01) * 0.002;
      }
      meshRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function FloatingOrb({
  position,
  color,
  scale,
  speed,
}: {
  position: [number, number, number];
  color: string;
  scale: number;
  speed: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.5;
      meshRef.current.position.x =
        position[0] + Math.cos(state.clock.elapsedTime * speed * 0.7) * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        transparent
        opacity={0.3}
        wireframe
      />
    </mesh>
  );
}

function ConnectionLines() {
  const lineRef = useRef<THREE.LineSegments>(null!);

  const positions = React.useMemo(() => {
    
    const pos = new Float32Array(60 * 3);
    for (let i = 0; i < 30; i++) {
      const i6 = i * 6;
      pos[i6] = (Math.random() - 0.5) * 10;
      pos[i6 + 1] = (Math.random() - 0.5) * 10;
      pos[i6 + 2] = (Math.random() - 0.5) * 10;
      pos[i6 + 3] = (Math.random() - 0.5) * 10;
      pos[i6 + 4] = (Math.random() - 0.5) * 10;
      pos[i6 + 5] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (lineRef.current) {
      lineRef.current.rotation.y = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <lineSegments ref={lineRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <lineBasicMaterial
        color="#b87333"
        transparent
        opacity={0.1}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  );
}
