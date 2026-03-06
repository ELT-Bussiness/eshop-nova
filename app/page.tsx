"use client";

import React, { useRef, useEffect, useState, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ScrollControls, useScroll, Html, Text } from "@react-three/drei";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import * as THREE from "three";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/contexts/ThemeContext";

// Dynamic imports for heavy components
const WaveTerrain = dynamic(() => import("@/components/three/WaveTerrain"), { ssr: false });
const FloatingGridLines = dynamic(
  () => import("@/components/three/WaveTerrain").then((mod) => ({ default: mod.FloatingGridLines })),
  { ssr: false }
);
const AmbientParticles = dynamic(
  () => import("@/components/three/WaveTerrain").then((mod) => ({ default: mod.AmbientParticles })),
  { ssr: false }
);
const CursorGlow = dynamic(() => import("@/components/ui/CursorGlow"), { ssr: false });
const LoadingScreen = dynamic(() => import("@/components/ui/LoadingScreen"), { ssr: false });

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// ═══════════════════════════════════════════════════════════════════════════════
//  VIDEO SHOWCASE DATA — Presentations for portal section
// ═══════════════════════════════════════════════════════════════════════════════

const showcaseItems = [
  {
    id: 1,
    title: "Marketplace Intelligent",
    subtitle: "Connectez vendeurs et acheteurs B2B",
    video: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    poster: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    accent: "#b87333",
  },
  {
    id: 2,
    title: "Boutiques SaaS Clé-en-main",
    subtitle: "Lancez votre e-commerce en 3 minutes",
    video: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    poster: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    accent: "#b87333",
  },
  {
    id: 3,
    title: "Sites Sur-Mesure",
    subtitle: "Design unique, performance maximale",
    video: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    poster: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    accent: "#b87333",
  },
  {
    id: 4,
    title: "Écosystème B2B Unifié",
    subtitle: "Tout connecté, tout optimisé",
    video: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    poster: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80",
    accent: "#b87333",
  },
];

// ═══════════════════════════════════════════════════════════════════════════════
//  SPATIAL NAVIGATION — Camera Rig
//  Controls camera position/rotation based on scroll progress through 4 Acts
// ═══════════════════════════════════════════════════════════════════════════════

interface CameraRigProps {
  onScrollProgress: (progress: number) => void;
}

function CameraRig({ onScrollProgress }: CameraRigProps) {
  const scroll = useScroll();
  const { camera } = useThree();
  const prevProgress = useRef(0);

  // Camera journey waypoints (Z positions for each Act)
  const waypoints = {
    act1: { z: 0, y: 0, rotX: 0 },           // Hero - L'Océan Filiforme
    act2: { z: -25, y: -2, rotX: -0.1 },     // Plongée & Couloir Spatial
    act3: { z: -45, y: -1, rotX: 0 },        // Portail de Distorsion
    act4: { z: -55, y: 0, rotX: 0 },         // Galerie Cylindrique
  };

  useFrame(() => {
    const progress = scroll.offset;
    
    // Emit progress for UI updates
    if (Math.abs(progress - prevProgress.current) > 0.001) {
      onScrollProgress(progress);
      prevProgress.current = progress;
    }

    // Calculate camera position based on progress
    let targetZ = 0;
    let targetY = 0;
    let targetRotX = 0;

    if (progress < 0.25) {
      // Act 1 → Act 2 transition (0-25%)
      const localProgress = progress / 0.25;
      targetZ = THREE.MathUtils.lerp(waypoints.act1.z, waypoints.act2.z, localProgress);
      targetY = THREE.MathUtils.lerp(waypoints.act1.y, waypoints.act2.y, localProgress);
      targetRotX = THREE.MathUtils.lerp(waypoints.act1.rotX, waypoints.act2.rotX, localProgress);
    } else if (progress < 0.5) {
      // Act 2 → Act 3 transition (25-50%)
      const localProgress = (progress - 0.25) / 0.25;
      targetZ = THREE.MathUtils.lerp(waypoints.act2.z, waypoints.act3.z, localProgress);
      targetY = THREE.MathUtils.lerp(waypoints.act2.y, waypoints.act3.y, localProgress);
      targetRotX = THREE.MathUtils.lerp(waypoints.act2.rotX, waypoints.act3.rotX, localProgress);
    } else if (progress < 0.75) {
      // Act 3 → Act 4 transition (50-75%)
      const localProgress = (progress - 0.5) / 0.25;
      targetZ = THREE.MathUtils.lerp(waypoints.act3.z, waypoints.act4.z, localProgress);
      targetY = THREE.MathUtils.lerp(waypoints.act3.y, waypoints.act4.y, localProgress);
      targetRotX = THREE.MathUtils.lerp(waypoints.act3.rotX, waypoints.act4.rotX, localProgress);
    } else {
      // Act 4 - Final scene (75-100%)
      targetZ = waypoints.act4.z;
      targetY = waypoints.act4.y;
      targetRotX = waypoints.act4.rotX;
    }

    // Smooth camera movement with lerp
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05);
    camera.rotation.x = THREE.MathUtils.lerp(camera.rotation.x, targetRotX, 0.05);
    
    // Subtle sway based on time for organic feel
    const time = Date.now() * 0.001;
    camera.position.x = Math.sin(time * 0.3) * 0.1;
    camera.rotation.z = Math.sin(time * 0.2) * 0.005;
  });

  return null;
}

// ═══════════════════════════════════════════════════════════════════════════════
//  ACT 1 — L'Océan Filiforme (Z = 0 to -10)
//  Wave terrain with floating particles and grid lines
// ═══════════════════════════════════════════════════════════════════════════════

function Act1Scene({ scrollProgress }: { scrollProgress: number }) {
  return (
    <group position={[0, 0, 0]}>
      <Suspense fallback={null}>
        <WaveTerrain scrollProgress={scrollProgress} />
        <FloatingGridLines scrollProgress={scrollProgress} count={30} />
        <AmbientParticles scrollProgress={scrollProgress} count={400} />
      </Suspense>
      
      {/* Ambient lighting for Act 1 */}
      <ambientLight intensity={0.15} color="#f0ece6" />
      <pointLight position={[10, 10, 10]} intensity={0.3} color="#b87333" />
      <pointLight position={[-10, -5, -10]} intensity={0.15} color="#b87333" />
    </group>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  ACT 2 — Le Couloir Spatial (Z = -10 to -40)
//  Spatial corridor with HTML content embedded in 3D space
// ═══════════════════════════════════════════════════════════════════════════════

function Act2Scene({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null!);
  const opacity = scrollProgress > 0.1 && scrollProgress < 0.5 ? 1 : 0;

  return (
    <group ref={groupRef} position={[0, 0, -20]}>
      {/* Spatial Grid Corridor Walls */}
      <GridCorridor opacity={opacity} />
      
      {/* Embedded HTML Content - About Section */}
      <Html
        transform
        distanceFactor={10}
        position={[-8, 2, -5]}
        rotation={[0, 0.3, 0]}
        style={{ opacity: scrollProgress > 0.15 ? 1 : 0, transition: "opacity 0.5s" }}
      >
        <div className="w-[400px] text-left pointer-events-none">
          <h2 
            className="text-4xl font-bold mb-4 font-display"
            style={{ color: "#ffffff", textShadow: "0 0 30px rgba(184,115,51,0.5), 0 2px 4px rgba(0,0,0,0.8)" }}
          >
            ABOUT <span className="text-[#e8a862]">ESHOPNOVA</span>
          </h2>
          <p 
            className="text-lg leading-relaxed"
            style={{ color: "#d4cfc8", textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}
          >
            La plateforme B2B nouvelle génération qui transforme votre commerce en expérience digitale immersive.
          </p>
        </div>
      </Html>

      {/* Stats embedded in 3D space */}
      <Html
        transform
        distanceFactor={8}
        position={[7, 0, -10]}
        rotation={[0, -0.25, 0]}
        style={{ opacity: scrollProgress > 0.2 ? 1 : 0, transition: "opacity 0.5s" }}
      >
        <div className="flex flex-col gap-6 pointer-events-none">
          <StatCard value="500+" label="Boutiques actives" delay={0} />
          <StatCard value="99.9%" label="Uptime garanti" delay={100} />
          <StatCard value="<3s" label="Mise en ligne" delay={200} />
        </div>
      </Html>
    </group>
  );
}

function StatCard({ value, label, delay }: { value: string; label: string; delay: number }) {
  return (
    <div 
      className="px-6 py-4 rounded-xl"
      style={{ 
        animationDelay: `${delay}ms`,
        background: "rgba(0, 0, 0, 0.6)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(184, 115, 51, 0.3)",
        boxShadow: "0 4px 30px rgba(0, 0, 0, 0.4), inset 0 0 20px rgba(184, 115, 51, 0.05)",
      }}
    >
      <div 
        className="text-3xl font-bold font-display"
        style={{ color: "#e8a862", textShadow: "0 0 20px rgba(184, 115, 51, 0.5)" }}
      >
        {value}
      </div>
      <div className="text-sm" style={{ color: "#d4cfc8" }}>{label}</div>
    </div>
  );
}

function GridCorridor({ opacity }: { opacity: number }) {
  const groupRef = useRef<THREE.Group>(null!);
  
  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    
    // Pulsing grid effect
    groupRef.current.children.forEach((child, i) => {
      const mesh = child as THREE.LineSegments;
      if (mesh.material) {
        (mesh.material as THREE.LineBasicMaterial).opacity = 
          opacity * (0.15 + Math.sin(t * 2 + i * 0.5) * 0.05);
      }
    });
  });

  const gridLines = React.useMemo(() => {
    const lines: React.ReactElement[] = [];
    const spacing = 3;
    const count = 20;
    
    // Vertical lines on both sides
    for (let i = 0; i < count; i++) {
      const z = -i * spacing;
      // Left wall
      lines.push(
        <lineSegments key={`left-${i}`} position={[-12, 0, z]}>
          <edgesGeometry args={[new THREE.PlaneGeometry(0.1, 8)]} />
          <lineBasicMaterial color="#b87333" transparent opacity={0.15} />
        </lineSegments>
      );
      // Right wall
      lines.push(
        <lineSegments key={`right-${i}`} position={[12, 0, z]}>
          <edgesGeometry args={[new THREE.PlaneGeometry(0.1, 8)]} />
          <lineBasicMaterial color="#b87333" transparent opacity={0.15} />
        </lineSegments>
      );
    }
    
    return lines;
  }, []);

  return <group ref={groupRef}>{gridLines}</group>;
}

// ═══════════════════════════════════════════════════════════════════════════════
//  ACT 3 — Le Portail de Distorsion (Z = -40 to -50)
//  Portal visual effect (Video is rendered in DOM overlay)
// ═══════════════════════════════════════════════════════════════════════════════

function Act3Scene({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null!);
  const isVisible = scrollProgress > 0.30 && scrollProgress < 0.72;
  
  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    
    // Portal pulsing effect
    groupRef.current.rotation.z = Math.sin(t * 0.5) * 0.02;
  });

  return (
    <group ref={groupRef} position={[0, 0, -45]}>
      {/* Outer Portal Arch - Glowing */}
      <mesh position={[0, 0, -2]} rotation={[0, 0, 0]}>
        <torusGeometry args={[10, 0.5, 16, 100]} />
        <meshBasicMaterial 
          color="#b87333" 
          transparent 
          opacity={isVisible ? 0.7 : 0}
          wireframe
        />
      </mesh>
      
      {/* Inner glow ring - Brighter */}
      <mesh position={[0, 0, -1.5]}>
        <torusGeometry args={[9, 0.2, 8, 60]} />
        <meshBasicMaterial 
          color="#e8a862" 
          transparent 
          opacity={isVisible ? 0.4 : 0}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Second inner ring */}
      <mesh position={[0, 0, -1]}>
        <torusGeometry args={[8.2, 0.1, 8, 60]} />
        <meshBasicMaterial 
          color="#ffffff" 
          transparent 
          opacity={isVisible ? 0.25 : 0}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      
      {/* Center glow */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[14, 10]} />
        <meshBasicMaterial 
          color="#b87333" 
          transparent 
          opacity={isVisible ? 0.05 : 0}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  ACT 4 — La Galerie Cylindrique (Z = -50 to -60)
//  Final scene with rotating feature showcase
// ═══════════════════════════════════════════════════════════════════════════════

function Act4Scene({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null!);
  const isActive = scrollProgress > 0.7;
  
  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    
    // Rotate carousel based on scroll in Act 4
    if (isActive) {
      const rotationProgress = (scrollProgress - 0.7) / 0.3;
      groupRef.current.rotation.y = rotationProgress * Math.PI * 2 + t * 0.08;
    }
  });

  const features = [
    { title: "API Commerce", icon: "⚡", desc: "Intégration rapide" },
    { title: "Marketplace", icon: "🏪", desc: "Multi-vendeurs" },
    { title: "Analytics", icon: "📊", desc: "Insights temps réel" },
    { title: "Integration", icon: "🔗", desc: "100+ connecteurs" },
    { title: "Paiements", icon: "💳", desc: "Sécurisé & global" },
    { title: "Support", icon: "🎯", desc: "24/7 dédié" },
  ];

  return (
    <group ref={groupRef} position={[0, 0, -55]}>
      {/* Background glow text - more visible */}
      <Text
        position={[0, 0, -12]}
        fontSize={4}
        color="#2a2520"
        anchorX="center"
        anchorY="middle"
        maxWidth={40}
      >
        ESHOPNOVA
      </Text>

      {/* Center call-to-action */}
      <Html
        transform
        distanceFactor={6}
        position={[0, 0, 0]}
        style={{ 
          opacity: isActive ? 1 : 0, 
          transition: "opacity 0.6s ease",
          pointerEvents: "none",
        }}
        center
      >
        <div className="text-center">
          <h3 
            className="text-3xl font-display font-bold mb-2"
            style={{ color: "#ffffff", textShadow: "0 0 40px rgba(184,115,51,0.6)" }}
          >
            Prêt à Transformer<br/>Votre Commerce?
          </h3>
          <p className="text-sm" style={{ color: "#e8a862" }}>
            Découvrez toutes nos fonctionnalités
          </p>
        </div>
      </Html>

      {/* Floating feature cards in carousel */}
      {features.map((feature, i) => {
        const angle = (i / features.length) * Math.PI * 2;
        const radius = 10;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        
        return (
          <group key={i} position={[x, 0, z]} rotation={[0, -angle + Math.PI / 2, 0]}>
            {/* Card background */}
            <mesh position={[0, 0, -0.1]}>
              <planeGeometry args={[4.5, 3.5]} />
              <meshBasicMaterial 
                color="#0f0f0f" 
                transparent 
                opacity={isActive ? 0.95 : 0}
              />
            </mesh>
            {/* Card border glow */}
            <mesh position={[0, 0, -0.05]}>
              <planeGeometry args={[4.6, 3.6]} />
              <meshBasicMaterial 
                color="#b87333" 
                transparent 
                opacity={isActive ? 0.3 : 0}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
            
            {/* Card HTML content */}
            <Html
              transform
              distanceFactor={5}
              position={[0, 0, 0.1]}
              style={{ 
                opacity: isActive ? 1 : 0, 
                transition: `opacity 0.5s ease ${i * 0.1}s`,
                pointerEvents: "none",
              }}
              center
            >
              <div className="text-center w-[180px]">
                <div className="text-4xl mb-2">{feature.icon}</div>
                <div 
                  className="text-lg font-bold font-display"
                  style={{ color: "#e8a862" }}
                >
                  {feature.title}
                </div>
                <div className="text-xs mt-1" style={{ color: "#b1a8a0" }}>
                  {feature.desc}
                </div>
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  SCENE COMPOSITION — Combines all Acts
// ═══════════════════════════════════════════════════════════════════════════════

function Scene({ onScrollProgress }: { onScrollProgress: (p: number) => void }) {
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleProgress = (p: number) => {
    setScrollProgress(p);
    onScrollProgress(p);
  };

  return (
    <>
      <CameraRig onScrollProgress={handleProgress} />
      
      {/* Scene Acts */}
      <Act1Scene scrollProgress={scrollProgress} />
      <Act2Scene scrollProgress={scrollProgress} />
      <Act3Scene scrollProgress={scrollProgress} />
      <Act4Scene scrollProgress={scrollProgress} />
    </>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  MARQUEE OVERLAY — Infinite scrolling banner (DOM)
// ═══════════════════════════════════════════════════════════════════════════════

function MarqueeOverlay({ visible }: { visible: boolean }) {
  const { theme } = useTheme();
  const textFaded = theme === "dark" ? "rgba(240,236,230,0.15)" : "rgba(18,14,10,0.1)";
  
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8 }}
          className="fixed bottom-0 left-0 right-0 z-20 py-6 pointer-events-none marquee"
        >
          <div className="marquee-inner">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex items-center gap-8 pr-8">
                <span className="text-6xl md:text-8xl font-display font-bold text-transparent stroke-text">
                  ESHOPNOVA
                </span>
                <span className="text-[#b87333] text-4xl">•</span>
                <span 
                  className="text-6xl md:text-8xl font-display font-bold"
                  style={{ color: textFaded }}
                >
                  COMMERCE B2B
                </span>
                <span className="text-[#b87333] text-4xl">•</span>
                <span className="text-6xl md:text-8xl font-display font-bold text-transparent stroke-text">
                  MARKETPLACE
                </span>
                <span className="text-[#b87333] text-4xl">•</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  THEME TOGGLE BUTTON
// ═══════════════════════════════════════════════════════════════════════════════

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <button
      onClick={toggleTheme}
      className="relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
      style={{
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: theme === "light" 
          ? "0 0 20px rgba(184, 115, 51, 0.3)" 
          : "0 0 20px rgba(0, 0, 0, 0.3)",
      }}
      aria-label="Toggle theme"
    >
      <motion.div
        initial={false}
        animate={{ rotate: theme === "dark" ? 0 : 180 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        {theme === "dark" ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f0ece6" strokeWidth="2">
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#120e0a" strokeWidth="2">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        )}
      </motion.div>
    </button>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  NAVBAR (Spatial Version) - Theme aware
// ═══════════════════════════════════════════════════════════════════════════════

function SpatialNavbar({ scrollProgress }: { scrollProgress: number }) {
  const { theme } = useTheme();
  const currentAct = scrollProgress < 0.25 ? 1 : scrollProgress < 0.5 ? 2 : scrollProgress < 0.75 ? 3 : 4;
  
  // Theme-aware colors
  const textColor = theme === "dark" ? "#f0ece6" : "#120e0a";
  const mutedColor = theme === "dark" ? "#b1a8a0" : "#4a4038";
  const inactiveBar = theme === "dark" ? "#333" : "#ddd";

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 px-8 py-6 flex justify-between items-center"
      style={{
        background: theme === "dark" 
          ? "linear-gradient(to bottom, rgba(11,11,11,0.9) 0%, transparent 100%)"
          : "linear-gradient(to bottom, rgba(247,245,242,0.9) 0%, transparent 100%)",
      }}
    >
      <div className="font-display text-2xl font-bold tracking-wider" style={{ color: textColor }}>
        ESHOP<span className="text-[#b87333]">NOVA</span>
      </div>
      
      {/* Progress indicator */}
      <div className="flex items-center gap-4">
        <div className="flex gap-2">
          {[1, 2, 3, 4].map((act) => (
            <div
              key={act}
              className="w-8 h-1 rounded-full transition-all duration-300"
              style={{
                backgroundColor: act <= currentAct ? "#b87333" : inactiveBar,
              }}
            />
          ))}
        </div>
        <span className="text-sm font-mono" style={{ color: mutedColor }}>
          ACT {currentAct}/4
        </span>
      </div>

      <div className="flex gap-4 items-center">
        <ThemeToggle />
      </div>
    </motion.nav>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  SCROLL INDICATOR
// ═══════════════════════════════════════════════════════════════════════════════

function ScrollIndicator({ visible }: { visible: boolean }) {
  const { theme } = useTheme();
  const textColor = theme === "dark" ? "#b1a8a0" : "#4a4038";
  
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed bottom-32 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2"
        >
          <span className="text-sm tracking-widest" style={{ color: textColor }}>SCROLL TO EXPLORE</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-[#b87333] flex items-start justify-center p-2"
          >
            <div className="w-1.5 h-3 rounded-full bg-[#b87333]" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  VIDEO SHOWCASE OVERLAY — DOM-based for reliable video playback
// ═══════════════════════════════════════════════════════════════════════════════

function VideoShowcaseOverlay({ scrollProgress }: { scrollProgress: number }) {
  const isVisible = scrollProgress > 0.30 && scrollProgress < 0.72;
  const videoIndex = Math.max(0, Math.min(
    showcaseItems.length - 1,
    Math.floor((scrollProgress - 0.30) / 0.10)
  ));
  
  const currentItem = showcaseItems[videoIndex];
  
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed inset-0 z-20 flex items-center justify-center pointer-events-none"
        >
          {/* Portal ring glow effect */}
          <div 
            className="absolute rounded-full"
            style={{
              width: "min(80vw, 600px)",
              height: "min(80vw, 600px)",
              background: "radial-gradient(circle, rgba(184,115,51,0.15) 0%, transparent 70%)",
              filter: "blur(40px)",
            }}
          />
          
          {/* Video Container */}
          <div 
            className="relative rounded-2xl overflow-hidden"
            style={{
              width: "min(85vw, 700px)",
              height: "min(50vw, 400px)",
              boxShadow: `
                0 0 60px rgba(184, 115, 51, 0.4),
                0 0 120px rgba(184, 115, 51, 0.2),
                inset 0 0 80px rgba(0, 0, 0, 0.6)
              `,
              border: "3px solid rgba(184, 115, 51, 0.5)",
              background: "#080808",
            }}
          >
            {/* Animated Portal Border */}
            <div 
              className="absolute inset-[-3px] rounded-2xl pointer-events-none"
              style={{
                background: `conic-gradient(from 0deg, #b87333, #e8a862, #b87333, #e8a862, #b87333)`,
                opacity: 0.6,
                animation: "spin 8s linear infinite",
              }}
            />
            <div 
              className="absolute inset-0 rounded-2xl"
              style={{ background: "#080808" }}
            />
            
            {/* Video Player */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={videoIndex}
                initial={{ x: "100%", opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: "-100%", opacity: 0 }}
                transition={{ 
                  duration: 0.6, 
                  ease: [0.25, 0.46, 0.45, 0.94],
                  opacity: { duration: 0.3 }
                }}
                className="absolute inset-0"
              >
                <video
                  key={currentItem.video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                  style={{ filter: "brightness(0.75) contrast(1.1)" }}
                >
                  <source src={currentItem.video} type="video/mp4" />
                </video>
              </motion.div>
            </AnimatePresence>
            
            {/* Gradient Overlays */}
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `
                  linear-gradient(to top, rgba(8,8,8,0.95) 0%, transparent 35%),
                  linear-gradient(to bottom, rgba(8,8,8,0.5) 0%, transparent 25%),
                  linear-gradient(to right, rgba(8,8,8,0.3) 0%, transparent 15%),
                  linear-gradient(to left, rgba(8,8,8,0.3) 0%, transparent 15%)
                `,
              }}
            />
            
            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-8 z-10">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={videoIndex}
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -60 }}
                  transition={{ 
                    duration: 0.5, 
                    ease: "easeOut",
                    delay: 0.15
                  }}
                >
                  <span 
                    className="text-xs tracking-[0.3em] uppercase mb-2 block"
                    style={{ color: "#b87333" }}
                  >
                    {String(videoIndex + 1).padStart(2, '0')} / {String(showcaseItems.length).padStart(2, '0')}
                  </span>
                  <h3 
                    className="text-3xl md:text-4xl font-display font-bold mb-2"
                    style={{ 
                      color: "#f0ece6", 
                      textShadow: "0 4px 20px rgba(0,0,0,0.8)" 
                    }}
                  >
                    {currentItem.title}
                  </h3>
                  <p 
                    className="text-base md:text-lg"
                    style={{ color: "#e8a862" }}
                  >
                    {currentItem.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
            
            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/50">
              <motion.div
                className="h-full bg-gradient-to-r from-[#b87333] to-[#e8a862]"
                style={{ 
                  width: `${((scrollProgress - 0.30) / 0.42) * 100}%`,
                  boxShadow: "0 0 10px rgba(184,115,51,0.8)",
                }}
              />
            </div>
          </div>
          
          {/* Side indicators */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3">
            {showcaseItems.map((_, i) => (
              <motion.div
                key={i}
                className="transition-all duration-300"
                animate={{
                  width: i === videoIndex ? 4 : 4,
                  height: i === videoIndex ? 32 : 12,
                  backgroundColor: i === videoIndex ? "#b87333" : "rgba(255,255,255,0.2)",
                }}
                style={{
                  borderRadius: 2,
                  boxShadow: i === videoIndex ? "0 0 15px rgba(184,115,51,0.6)" : "none",
                }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  FINAL CTA OVERLAY — Services & Contact (Immersive Design)
// ═══════════════════════════════════════════════════════════════════════════════

function FinalCTAOverlay({ scrollProgress }: { scrollProgress: number }) {
  const isVisible = scrollProgress > 0.72;
  // Calculate progress within Act 4 (0.72 to 1.0)
  const localProgress = Math.max(0, Math.min(1, (scrollProgress - 0.72) / 0.28));
  
  const services = [
    { icon: "🛒", title: "Boutiques en Ligne", desc: "E-commerce performant" },
    { icon: "📱", title: "Apps Mobiles", desc: "iOS & Android" },
    { icon: "🎨", title: "Design UX/UI", desc: "Interfaces immersives" },
    { icon: "📊", title: "Analytics", desc: "Insights temps réel" },
    { icon: "🔗", title: "Intégrations", desc: "100+ connecteurs" },
    { icon: "🛡️", title: "Support 24/7", desc: "Assistance dédiée" },
  ];

  // Dynamic transforms based on scroll
  const headerY = Math.max(0, (1 - localProgress * 3) * 100);
  const headerOpacity = Math.min(1, localProgress * 4);
  const cardsProgress = Math.max(0, (localProgress - 0.15) * 2);
  const contactProgress = Math.max(0, (localProgress - 0.5) * 2);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-20 pointer-events-none"
        >
          {/* Cinematic Background Layers */}
          <div className="absolute inset-0">
            {/* Vignette */}
            <div 
              className="absolute inset-0"
              style={{
                background: `radial-gradient(ellipse 80% 60% at 50% 50%, transparent 0%, rgba(5,5,5,0.95) 100%)`,
              }}
            />
            {/* Top golden glow */}
            <motion.div 
              className="absolute inset-0"
              style={{
                background: `radial-gradient(ellipse 120% 50% at 50% 0%, rgba(184,115,51,0.15) 0%, transparent 50%)`,
                opacity: headerOpacity,
              }}
            />
            {/* Floating particles effect */}
            <div 
              className="absolute inset-0"
              style={{
                backgroundImage: `
                  radial-gradient(circle at 20% 30%, rgba(184,115,51,0.08) 0%, transparent 2%),
                  radial-gradient(circle at 80% 40%, rgba(232,168,98,0.06) 0%, transparent 2%),
                  radial-gradient(circle at 60% 70%, rgba(184,115,51,0.05) 0%, transparent 2%),
                  radial-gradient(circle at 30% 80%, rgba(232,168,98,0.07) 0%, transparent 2%)
                `,
                transform: `translateY(${-localProgress * 30}px)`,
                transition: "transform 0.1s ease-out",
              }}
            />
          </div>
          
          {/* Main Content - Scroll-animated */}
          <div className="relative h-full flex flex-col items-center justify-start pt-24 md:pt-28 px-4 md:px-8 overflow-visible">
            
            {/* Header Section */}
            <motion.div
              className="text-center mb-8 md:mb-12"
              style={{
                transform: `translateY(${headerY}px)`,
                opacity: headerOpacity,
                transition: "transform 0.1s ease-out, opacity 0.1s ease-out",
              }}
            >
              <div 
                className="inline-flex items-center gap-3 px-5 py-2 rounded-full mb-6"
                style={{
                  background: "rgba(184,115,51,0.15)",
                  border: "1px solid rgba(184,115,51,0.3)",
                }}
              >
                <span className="w-2 h-2 rounded-full bg-[#b87333] animate-pulse" />
                <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#e8a862" }}>
                  Nos Expertises
                </span>
              </div>
              
              <h2 
                className="text-3xl md:text-5xl lg:text-6xl font-display font-bold mb-4 leading-tight"
                style={{ 
                  color: "#f0ece6",
                  textShadow: "0 4px 40px rgba(0,0,0,0.8), 0 0 80px rgba(184,115,51,0.3)" 
                }}
              >
                L&apos;Excellence <span style={{ color: "#b87333" }}>Digitale</span>
                <br />À Votre Portée
              </h2>
            </motion.div>
            
            {/* Services Cards - Horizontal scroll feel */}
            <div 
              className="w-full max-w-6xl mb-10"
              style={{
                opacity: Math.min(1, cardsProgress * 2),
                transform: `translateY(${Math.max(0, (1 - cardsProgress) * 60)}px)`,
                transition: "transform 0.15s ease-out, opacity 0.15s ease-out",
              }}
            >
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
                {services.map((service, i) => {
                  const cardDelay = i * 0.08;
                  const cardOpacity = Math.min(1, Math.max(0, (cardsProgress - cardDelay) * 3));
                  const cardY = Math.max(0, (1 - cardOpacity) * 40);
                  
                  return (
                    <div
                      key={i}
                      className="relative p-4 md:p-5 rounded-xl text-center group pointer-events-auto cursor-pointer transition-all duration-300 hover:scale-105"
                      style={{
                        background: "linear-gradient(145deg, rgba(20,18,14,0.95) 0%, rgba(12,12,10,0.98) 100%)",
                        border: "1px solid rgba(184,115,51,0.2)",
                        boxShadow: "0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.03)",
                        opacity: cardOpacity,
                        transform: `translateY(${cardY}px)`,
                        transition: "transform 0.2s ease-out, opacity 0.2s ease-out, scale 0.3s ease",
                      }}
                    >
                      {/* Glow on hover */}
                      <div 
                        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{
                          background: "radial-gradient(ellipse at 50% 0%, rgba(184,115,51,0.15) 0%, transparent 70%)",
                          boxShadow: "0 0 40px rgba(184,115,51,0.2)",
                        }}
                      />
                      <div className="relative z-10">
                        <div className="text-3xl md:text-4xl mb-2 transform group-hover:scale-110 transition-transform duration-300">
                          {service.icon}
                        </div>
                        <h3 
                          className="text-sm md:text-base font-display font-bold mb-1"
                          style={{ color: "#e8a862" }}
                        >
                          {service.title}
                        </h3>
                        <p className="text-xs" style={{ color: "#8a8278" }}>
                          {service.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Contact CTA Section */}
            <div 
              className="w-full max-w-3xl"
              style={{
                opacity: Math.min(1, contactProgress * 2),
                transform: `translateY(${Math.max(0, (1 - contactProgress) * 50)}px) scale(${0.9 + contactProgress * 0.1})`,
                transition: "transform 0.15s ease-out, opacity 0.15s ease-out",
              }}
            >
              <div 
                className="relative p-6 md:p-10 rounded-2xl text-center overflow-hidden pointer-events-auto"
                style={{
                  background: "linear-gradient(160deg, rgba(25,22,18,0.98) 0%, rgba(10,9,8,0.99) 100%)",
                  border: "2px solid rgba(184,115,51,0.35)",
                  boxShadow: `
                    0 30px 80px rgba(0,0,0,0.6),
                    0 0 100px rgba(184,115,51,0.08),
                    inset 0 1px 0 rgba(255,255,255,0.05)
                  `,
                }}
              >
                {/* Animated border glow */}
                <div 
                  className="absolute inset-0 rounded-2xl opacity-40"
                  style={{
                    background: `conic-gradient(from ${localProgress * 360}deg, transparent, rgba(184,115,51,0.5), transparent, rgba(232,168,98,0.3), transparent)`,
                    filter: "blur(20px)",
                  }}
                />
                
                <div className="relative z-10">
                  <h3 
                    className="text-2xl md:text-3xl font-display font-bold mb-3"
                    style={{ color: "#f0ece6" }}
                  >
                    Prêt à Démarrer ?
                  </h3>
                  <p className="mb-6 max-w-lg mx-auto text-sm md:text-base" style={{ color: "#a89f94" }}>
                    Consultation gratuite pour définir ensemble votre projet digital
                  </p>
                  
                  {/* Contact Links */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
                    <a 
                      href="mailto:contact@eshopnova.com"
                      className="flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all duration-300 hover:scale-105 hover:bg-[rgba(184,115,51,0.25)]"
                      style={{
                        background: "rgba(184,115,51,0.12)",
                        border: "1px solid rgba(184,115,51,0.25)",
                      }}
                    >
                      <span>✉️</span>
                      <span className="text-sm" style={{ color: "#e8a862" }}>contact@eshopnova.com</span>
                    </a>
                    <a 
                      href="tel:+33123456789"
                      className="flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all duration-300 hover:scale-105 hover:bg-[rgba(184,115,51,0.25)]"
                      style={{
                        background: "rgba(184,115,51,0.12)",
                        border: "1px solid rgba(184,115,51,0.25)",
                      }}
                    >
                      <span>📞</span>
                      <span className="text-sm" style={{ color: "#e8a862" }}>+33 1 23 45 67 89</span>
                    </a>
                  </div>
                  
                  {/* Main CTA Button */}
                  <button
                    className="px-8 py-3.5 rounded-full font-display font-bold text-base transition-all duration-300 hover:scale-105"
                    style={{
                      background: "linear-gradient(135deg, #b87333 0%, #d4954a 50%, #e8a862 100%)",
                      color: "#0a0a0a",
                      boxShadow: "0 8px 30px rgba(184,115,51,0.4), inset 0 1px 0 rgba(255,255,255,0.2)",
                    }}
                  >
                    Demander un Devis Gratuit
                  </button>
                  
                  {/* Social Links */}
                  <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-[rgba(255,255,255,0.06)]">
                    {[
                      { name: "LinkedIn", icon: "in" },
                      { name: "Twitter", icon: "𝕏" },
                      { name: "Instagram", icon: "📷" },
                    ].map((social) => (
                      <a 
                        key={social.name}
                        href="#"
                        className="flex items-center gap-2 text-sm transition-all duration-300 hover:text-[#e8a862] hover:scale-110"
                        style={{ color: "#6b6560" }}
                      >
                        <span>{social.icon}</span>
                        <span className="hidden sm:inline">{social.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Copyright */}
            <div 
              className="mt-8 text-center"
              style={{
                opacity: Math.min(1, contactProgress * 1.5),
              }}
            >
              <p className="text-xs" style={{ color: "#4a4540" }}>
                © 2026 EshopNova — Solutions E-commerce Premium
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  MAIN PAGE COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const { theme } = useTheme();
  
  // Theme-aware background colors
  const bgColor = theme === "dark" ? "#0b0b0b" : "#f7f5f2";
  const bgColorRgba = theme === "dark" ? "rgba(11,11,11,0.9)" : "rgba(247,245,242,0.9)";

  useEffect(() => {
    // Simulate loading complete
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LoadingScreen />
      <CursorGlow />
      
      {/* DOM Overlays */}
      <SpatialNavbar scrollProgress={scrollProgress} />
      <MarqueeOverlay visible={scrollProgress < 0.15} />
      <ScrollIndicator visible={scrollProgress < 0.05 && !isLoading} />
      
      {/* Video Showcase - Rendered in DOM for reliable playback */}
      <VideoShowcaseOverlay scrollProgress={scrollProgress} />
      
      {/* Final CTA & Contact - Act 4 */}
      <FinalCTAOverlay scrollProgress={scrollProgress} />

      {/* Full-screen WebGL Canvas */}
      <div className="fixed inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, 0], fov: 75, near: 0.1, far: 200 }}
          gl={{ 
            antialias: true, 
            alpha: false,
            powerPreference: "high-performance",
          }}
          dpr={[1, 2]}
          style={{ background: bgColor, transition: "background 0.6s ease" }}
        >
          <color attach="background" args={[bgColor]} />
          
          {/* Global fog for depth - theme aware */}
          <fog attach="fog" args={[bgColor, 30, 80]} />
          
          {/* ScrollControls wraps the scene for scroll-based navigation */}
          <ScrollControls pages={4} damping={0.25}>
            <Scene onScrollProgress={setScrollProgress} />
          </ScrollControls>
        </Canvas>
      </div>

      {/* Noise overlay */}
      <div className="noise pointer-events-none" />
      
      {/* Gradient overlays for depth - theme aware */}
      <div 
        className="fixed inset-0 z-10 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 40% at 50% 0%, rgba(184,115,51,0.08) 0%, transparent 60%),
            radial-gradient(ellipse 60% 30% at 50% 100%, ${bgColorRgba} 0%, transparent 80%)
          `,
          transition: "background 0.6s ease",
        }}
      />
    </>
  );
}
