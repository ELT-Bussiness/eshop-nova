"use client";

import React, { useEffect, useMemo, useRef, useState, useLayoutEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Enregistrer le plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Origin = { x: number; y: number; t: number };

type DemoItem = {
  title: string;
  tag: string;
  href: string;
  videoSrc?: string;
  posterSrc?: string;
};

function DemoTile({
  item,
  onOpen,
  reduceMotion,
  index,
}: {
  item: DemoItem;
  onOpen: (o: Origin, item: DemoItem) => void;
  reduceMotion: boolean;
  index: number;
}) {
  const tileRef = useRef<HTMLButtonElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoOk, setVideoOk] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const canUseVideo = !!item.videoSrc && videoOk;

  // Forcer le play de la vidéo au montage
  useEffect(() => {
    if (videoRef.current && canUseVideo) {
      videoRef.current.play().catch(() => {});
    }
  }, [canUseVideo]);

  // Animation au survol style wodniack
  useEffect(() => {
    if (reduceMotion || !tileRef.current) return;
    
    const tile = tileRef.current;
    
    const handleMouseMove = (e: MouseEvent) => {
      const rect = tile.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Effet de rotation 3D subtil
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      
      tile.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
    };
    
    const handleMouseLeave = () => {
      tile.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)';
    };
    
    tile.addEventListener('mousemove', handleMouseMove);
    tile.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      tile.removeEventListener('mousemove', handleMouseMove);
      tile.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [reduceMotion]);

  return (
    <motion.button
      ref={tileRef}
      type="button"
      aria-label={`Ouvrir la démo: ${item.title}`}
      className="group relative text-left overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
      style={{
        borderRadius: 24,
        border: "1px solid rgba(255,255,255,0.15)",
        background: "rgba(20,20,20,0.8)",
        boxShadow: "0 4px 30px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)",
        transition: "transform 0.3s cubic-bezier(0.33, 1, 0.68, 1), box-shadow 0.3s ease",
        willChange: "transform",
        minHeight: 280,
        width: "100%",
      }}
      initial={{ opacity: 1, y: 0, scale: 1 }} // Toujours visible dès le départ
      onMouseEnter={() => {
        setIsHovered(true);
        if (reduceMotion) return;
        videoRef.current?.play().catch(() => {});
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        if (reduceMotion) return;
        videoRef.current?.pause();
      }}
      onClick={(e) => {
        const o: Origin = { x: e.clientX, y: e.clientY, t: Date.now() };
        try {
          sessionStorage.setItem("eshopnova-demo-origin", JSON.stringify(o));
        } catch {}
        onOpen(o, item);
      }}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden" style={{ borderRadius: 24, background: "#1a1a1a" }}>
        {canUseVideo ? (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700"
            style={{
              transform: isHovered ? 'scale(1.08)' : 'scale(1)',
              zIndex: 5,
              display: "block",
            }}
            poster={item.posterSrc}
            muted
            playsInline
            loop
            autoPlay
            preload="auto"
            onError={() => setVideoOk(false)}
          >
            <source src={item.videoSrc} type="video/mp4" />
            Votre navigateur ne supporte pas la vid\u00e9o.
          </video>
        ) : (
          // Gradient animé élégant et dynamique
          <motion.div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(circle at 20% 30%, 
                  hsl(${index * 40 + 10}, 75%, 55%) 0%, 
                  hsl(${index * 40 + 50}, 65%, 45%) 35%,
                  hsl(${index * 40 + 80}, 55%, 35%) 65%,
                  rgba(8,8,8,0.98) 100%)
              `,
              zIndex: 5,
            }}
            animate={{
              backgroundPosition: isHovered ? ["0% 0%", "100% 100%"] : ["0% 0%", "50% 50%"],
              backgroundSize: isHovered ? ["100% 100%", "150% 150%"] : ["140% 140%", "120% 120%"],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          >
            {/* Pattern overlay avec effet de profondeur */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `
                  radial-gradient(circle at 10% 20%, rgba(255,255,255,0.15) 0%, transparent 40%),
                  radial-gradient(circle at 90% 70%, rgba(255,255,255,0.1) 0%, transparent 35%),
                  radial-gradient(circle at 50% 50%, rgba(184,115,51,0.2) 0%, transparent 50%)
                `,
              }}
            />
            
            {/* Particules animées */}
            <motion.div
              className="absolute inset-0"
              animate={{
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 rounded-full bg-white"
                  style={{
                    left: `${(i * 23 + 10) % 90}%`,
                    top: `${(i * 31 + 15) % 80}%`,
                    opacity: 0.4,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.2, 0.6, 0.2],
                    scale: [1, 1.5, 1],
                  }}
                  transition={{
                    duration: 3 + i * 0.5,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                />
              ))}
            </motion.div>

            {/* Titre stylisé au centre */}
            <div className="absolute inset-0 flex items-center justify-center" style={{ zIndex: 100 }}>
              <div className="text-center px-6">
                <motion.p 
                  style={{ 
                    color: "rgba(255,255,255,0.95)", 
                    fontSize: "clamp(20px, 4vw, 32px)",
                    fontWeight: "800",
                    textShadow: "0 2px 20px rgba(0,0,0,0.5)",
                    letterSpacing: "-0.02em",
                  }}
                  animate={{
                    scale: isHovered ? 1.05 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {item.title}
                </motion.p>
                <motion.p 
                  style={{ 
                    color: "rgba(255,255,255,0.7)", 
                    fontSize: 14,
                    marginTop: 12,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    fontWeight: 600,
                  }}
                  animate={{
                    y: isHovered ? -3 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  Démo {index + 1} • {item.tag}
                </motion.p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Overlay gradient amélioré */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            background: `
              linear-gradient(to bottom, rgba(0,0,0,0.0) 0%, rgba(0,0,0,0.0) 40%, rgba(0,0,0,0.75) 100%),
              radial-gradient(circle at 50% 50%, transparent 0%, rgba(0,0,0,0.2) 100%)
            `,
            opacity: isHovered ? 0.6 : 1,
            zIndex: 10,
          }}
        />

        {/* Effet de brillance au survol */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 50%)",
            opacity: isHovered ? 1 : 0,
            zIndex: 10,
          }}
        />

        {/* Tag avec animation */}
        <motion.div 
          className="absolute left-5 top-5"
          animate={{ y: isHovered ? -3 : 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
          style={{ zIndex: 20 }}
        >
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] uppercase tracking-[0.22em] font-medium backdrop-blur-md"
            style={{
              background: "rgba(184,115,51,0.9)",
              border: "1px solid rgba(184,115,51,1)",
              color: "rgba(255,255,255,0.95)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            {item.tag}
          </span>
        </motion.div>

        {/* Contenu du bas */}
        <div className="absolute left-0 right-0 bottom-0 p-6" style={{ zIndex: 20 }}>
          <motion.div
            animate={{ y: isHovered ? -5 : 0 }}
            transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
          >
            <p
              className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] leading-tight"
              style={{ color: "var(--fg)" }}
            >
              {item.title}
            </p>
            <div className="flex items-center gap-2 mt-3">
              <motion.span 
                className="text-xs font-medium tracking-wide"
                style={{ color: "var(--accent)" }}
                animate={{ x: isHovered ? 5 : 0 }}
                transition={{ duration: 0.3 }}
              >
                Voir le projet
              </motion.span>
              <motion.svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                style={{ color: "var(--accent)" }}
                animate={{ x: isHovered ? 8 : 0, opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </motion.svg>
            </div>
          </motion.div>
        </div>

        {/* Bordure animée au survol */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            borderRadius: 24,
            border: "1px solid rgba(184,115,51,0.5)",
            opacity: isHovered ? 1 : 0,
          }}
        />
      </div>
    </motion.button>
  );
}

export default function DemoWorldSection() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const curtainLeftRef = useRef<HTMLDivElement>(null);
  const curtainRightRef = useRef<HTMLDivElement>(null);
  const seedRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cardsRefs = useRef<(HTMLDivElement | null)[]>([]);

  const demos: DemoItem[] = useMemo(
    () => [
      {
        title: "Marketplace — Multi-vendeurs",
        tag: "Market",
        href: "https://example.com",
        // Pas de videoSrc - utilise gradient animé
      },
      {
        title: "Boutique SaaS — Template premium",
        tag: "SaaS",
        href: "https://example.com",
      },
      {
        title: "E-commerce sur-mesure — Brand",
        tag: "Custom",
        href: "https://example.com",
      },
      {
        title: "Boutique — Mode / Lifestyle",
        tag: "Store",
        href: "https://example.com",
      },
      {
        title: "Portfolio — Créatif Digital",
        tag: "Portfolio",
        href: "https://example.com",
      },
    ],
    []
  );

  // GSAP ScrollTrigger - Carousel avec mouvements rapides une carte à la fois
  useLayoutEffect(() => {
    if (reduceMotion) return;
    if (typeof window === "undefined") return;

    // Initialiser les positions des rideaux et du contenu
    gsap.set([curtainLeftRef.current, curtainRightRef.current], { x: "0%", opacity: 1 });
    gsap.set(contentRef.current, { scale: 1, y: 0, opacity: 1 });
    
    // Initialiser toutes les cartes hors écran à droite
    cardsRefs.current.forEach((card) => {
      if (card) {
        gsap.set(card, { 
          x: 400,
          opacity: 0,
          scale: 0.9,
        });
      }
    });

    const ctx = gsap.context(() => {
      const numCards = demos.length;
      // Durée : ouverture + (arrivée + pause + départ) pour chaque carte
      const openingDuration = 0.25; // 25% pour l'ouverture
      const cardCycleDuration = 0.75 / numCards; // 75% divisé par nombre de cartes
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: `+=${600 + numCards * 180}%`, // Durée augmentée pour ralentir
          scrub: 1.8, // Scrub plus élevé = mouvement plus lent et fluide
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
        },
      });

      // Phase 1 (0% - 15%): Le seed disparaît
      tl.to(
        seedRef.current,
        {
          scale: 0.7,
          opacity: 0,
          duration: 0.15,
          ease: "power2.out",
        },
        0
      );

      // Phase 2 (5% - 25%): Les rideaux s'ouvrent élégamment
      tl.to(
        curtainLeftRef.current,
        {
          x: "-110%",
          opacity: 0,
          duration: 0.2,
          ease: "power3.inOut",
        },
        0.05
      );

      tl.to(
        curtainRightRef.current,
        {
          x: "110%",
          opacity: 0,
          duration: 0.2,
          ease: "power3.inOut",
        },
        0.05
      );

      // Phase 3 (20% - 25%): Le contenu s'anime
      tl.fromTo(
        contentRef.current,
        {
          scale: 1.02,
          y: 10,
        },
        {
          scale: 1,
          y: 0,
          duration: 0.05,
          ease: "power2.out",
        },
        0.2
      );

      // Phase 4 (25% - 100%): Carousel des cartes
      cardsRefs.current.forEach((card, i) => {
        if (!card) return;
        
        const cycleStart = openingDuration + (i * cardCycleDuration);
        const entryDuration = cardCycleDuration * 0.25; // 25% pour arrivée rapide
        const displayDuration = cardCycleDuration * 0.5; // 50% pour pause au centre
        const exitDuration = cardCycleDuration * 0.25; // 25% pour départ rapide
        
        // Arrivée rapide de la droite au centre
        tl.fromTo(
          card,
          {
            x: 400,
            opacity: 0,
            scale: 0.9,
            rotationY: 20,
          },
          {
            x: 0,
            opacity: 1,
            scale: 1,
            rotationY: 0,
            duration: entryDuration,
            ease: "power2.out",
          },
          cycleStart
        );

        // Légère animation pendant la pause pour garder vivant
        tl.to(
          card,
          {
            scale: 1.02,
            duration: displayDuration * 0.3,
            ease: "sine.inOut",
            yoyo: true,
            repeat: 1,
          },
          cycleStart + entryDuration + displayDuration * 0.2
        );

        // Départ rapide vers la gauche
        tl.to(
          card,
          {
            x: -400,
            opacity: 0,
            scale: 0.9,
            rotationY: -20,
            duration: exitDuration,
            ease: "power2.in",
          },
          cycleStart + entryDuration + displayDuration
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduceMotion, demos.length]);

  const open = (o: Origin, item: DemoItem) => {
    try {
      sessionStorage.setItem("eshopnova-demo-origin", JSON.stringify(o));
    } catch {}
    try {
      window.open(item.href, "_blank", "noopener,noreferrer");
    } catch {}
  };

  return (
    <section
      id="demo"
      ref={sectionRef}
      className="relative"
      style={{ background: "var(--bg)", overflow: "hidden" }}
    >
      {/* Trigger pour le ScrollTrigger avec pin */}
      <div
        ref={triggerRef}
        className="relative min-h-screen"
        style={{
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
          overflow: "hidden", // Empêcher les rideaux de dépasser hors de la section
        }}
      >
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 grid-lines opacity-20" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 45% at 50% 30%, rgba(184,115,51,0.10) 0%, transparent 70%)",
            }}
          />

          <div className="absolute inset-0 overflow-hidden opacity-[0.12]">
            <div className="absolute left-0 right-0 top-[-10%]">
              <div
                className="font-display font-extrabold uppercase select-none pointer-events-none"
                style={{
                  color: "var(--fg)",
                  opacity: 0.08,
                  fontSize: "clamp(5rem,16vw,14rem)",
                  lineHeight: 0.82,
                  letterSpacing: "-0.05em",
                  whiteSpace: "nowrap",
                }}
              >
                DEMO WORLD DEMO WORLD DEMO WORLD
              </div>
              <div
                className="font-display font-extrabold uppercase select-none pointer-events-none"
                style={{
                  color: "var(--fg)",
                  opacity: 0.055,
                  fontSize: "clamp(5rem,16vw,14rem)",
                  lineHeight: 0.82,
                  letterSpacing: "-0.05em",
                  whiteSpace: "nowrap",
                  transform: "translateX(-12%)",
                }}
              >
                MARKETPLACE SITES MARKETPLACE SITES
              </div>
            </div>
          </div>
        </div>

        {/* Contenu principal - AU-DESSUS des rideaux maintenant */}
        <div
          ref={contentRef}
          className="relative z-20 h-full min-h-screen px-6 md:px-12 pt-28 pb-16"
          style={{ 
            opacity: 1,
            overflow: "visible",
          }}
        >
          <div className="max-w-[1400px] mx-auto" style={{ overflow: "visible" }}>
            {/* Header avec animations style wodniack */}
            <div className="mb-16 max-w-4xl">
              {/* Ligne décorative animée */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="w-24 h-px mb-8"
                style={{ 
                  background: "linear-gradient(90deg, var(--accent), transparent)",
                  transformOrigin: "left",
                }}
              />
              
              {/* Label animé */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-[11px] uppercase tracking-[0.35em] mb-6 flex items-center gap-3"
                style={{ color: "var(--accent)" }}
              >
                <span className="inline-block w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
                Démo immersive
              </motion.p>
              
              {/* Titre principal avec effet de révélation */}
              <div className="overflow-hidden">
                <motion.h2
                  initial={{ y: "100%" }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]"
                  style={{ color: "var(--fg)" }}
                >
                  Entre dans l&apos;univers.
                </motion.h2>
              </div>
              <div className="overflow-hidden">
                <motion.h2
                  initial={{ y: "100%" }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]"
                  style={{ color: "var(--accent)" }}
                >
                  Choisis une démo.
                </motion.h2>
              </div>
              
              {/* Sous-titre */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-base md:text-lg mt-8 max-w-xl"
                style={{ color: "var(--fg-muted)" }}
              >
                Explore nos créations et découvre comment nous transformons les idées en expériences digitales mémorables.
              </motion.p>
            </div>

            {reduceMotion ? (
              <div className="grid lg:grid-cols-2 gap-6">
                {demos.map((d, i) => (
                  <DemoTile
                    key={`${d.tag}-${d.title}`}
                    item={d}
                    onOpen={open}
                    reduceMotion={!!reduceMotion}
                    index={i}
                  />
                ))}
              </div>
            ) : (
              <div
                className="relative"
                style={{ 
                  borderRadius: 18,
                  minHeight: 500,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  perspective: "1500px",
                }}
              >
                {demos.map((d, i) => (
                  <div
                    key={`${d.tag}-${d.title}`}
                    ref={(el) => { cardsRefs.current[i] = el; }}
                    className="absolute"
                    style={{ 
                      width: "min(800px, 85vw)",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <DemoTile item={d} onOpen={open} reduceMotion={false} index={i} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Seed (logo au centre) avec animations wodniack-style */}
        <div
          ref={seedRef}
          className="absolute inset-0 z-30 flex items-center justify-center px-6 pointer-events-none"
          style={{ opacity: reduceMotion ? 0 : 1 }}
        >
          <div className="w-full max-w-3xl mx-auto text-center">
            {/* Container du seed avec anneaux animés */}
            <div className="relative mx-auto" style={{ width: 200, height: 200 }}>
              {/* Anneau externe pulsant */}
              <motion.div
                className="absolute inset-0"
                style={{
                  borderRadius: 999,
                  border: "1px solid rgba(184,115,51,0.2)",
                }}
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.5, 0, 0.5],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              {/* Second anneau pulsant (décalé) */}
              <motion.div
                className="absolute inset-0"
                style={{
                  borderRadius: 999,
                  border: "1px solid rgba(184,115,51,0.15)",
                }}
                animate={{
                  scale: [1, 1.25, 1],
                  opacity: [0.3, 0, 0.3],
                }}
                transition={{
                  duration: 3,
                  delay: 1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              {/* Cercle principal */}
              <motion.div
                className="absolute inset-2 flex items-center justify-center"
                style={{
                  borderRadius: 999,
                  border: "1px solid rgba(184,115,51,0.55)",
                  background: "rgba(6,6,6,0.95)",
                  boxShadow: "0 0 0 1px rgba(255,255,255,0.06) inset, 0 25px 80px rgba(0,0,0,0.65)",
                }}
                animate={{
                  boxShadow: [
                    "0 0 0 1px rgba(255,255,255,0.06) inset, 0 25px 80px rgba(0,0,0,0.65), 0 0 60px rgba(184,115,51,0.15)",
                    "0 0 0 1px rgba(255,255,255,0.06) inset, 0 25px 80px rgba(0,0,0,0.65), 0 0 100px rgba(184,115,51,0.25)",
                    "0 0 0 1px rgba(255,255,255,0.06) inset, 0 25px 80px rgba(0,0,0,0.65), 0 0 60px rgba(184,115,51,0.15)",
                  ],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {/* Lettre N animée */}
                <motion.span
                  className="font-display text-8xl font-black"
                  style={{
                    color: "var(--accent)",
                    textShadow: "0 0 40px rgba(184,115,51,0.4)",
                  }}
                  animate={{
                    textShadow: [
                      "0 0 40px rgba(184,115,51,0.4)",
                      "0 0 60px rgba(184,115,51,0.6)",
                      "0 0 40px rgba(184,115,51,0.4)",
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  N
                </motion.span>
              </motion.div>
              {/* Points orbitaux */}
              <motion.div
                className="absolute inset-0"
                style={{ borderRadius: 999 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <div
                  className="absolute"
                  style={{
                    top: "50%",
                    left: -3,
                    width: 6,
                    height: 6,
                    borderRadius: 999,
                    background: "var(--accent)",
                    transform: "translateY(-50%)",
                    boxShadow: "0 0 12px rgba(184,115,51,0.6)",
                  }}
                />
              </motion.div>
            </div>
            {/* Texte indicatif */}
            <motion.div
              className="mt-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <div className="flex items-center justify-center gap-2 mb-3">
                <motion.div
                  className="w-1 h-1 rounded-full"
                  style={{ background: "var(--accent)" }}
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <p
                  className="text-[11px] uppercase tracking-[0.35em] font-medium"
                  style={{ color: "rgba(255,255,255,0.75)" }}
                >
                  Défile pour ouvrir
                </p>
                <motion.div
                  className="w-1 h-1 rounded-full"
                  style={{ background: "var(--accent)" }}
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.75 }}
                />
              </div>
              {/* Flèche animée */}
              <motion.div
                className="flex justify-center"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="rgba(184,115,51,0.7)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Rideaux avec texte défilant style wodniack - AU-DESSUS du contenu */}
        <div className="absolute inset-0 z-25 pointer-events-none" style={{ overflow: "visible" }}>
          {/* Rideau gauche */}
          <div
            ref={curtainLeftRef}
            className="absolute inset-y-0 left-0 w-1/2 overflow-hidden"
            style={{
              background: "rgba(8,8,8,0.98)",
              borderRight: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            {/* Texte défilant vertical */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
              <motion.div
                className="absolute whitespace-nowrap"
                style={{
                  writingMode: "vertical-rl",
                  textOrientation: "mixed",
                  fontSize: "clamp(80px, 15vw, 200px)",
                  fontWeight: 900,
                  color: "rgba(184,115,51,0.03)",
                  letterSpacing: "-0.02em",
                }}
                animate={{ y: ["0%", "-50%"] }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              >
                NOVA • DESIGN • CREATIVE • NOVA • DESIGN • CREATIVE • 
              </motion.div>
            </div>
            <div
              className="absolute inset-y-0 right-0 w-px"
              style={{ background: "rgba(184,115,51,0.35)" }}
            />
            {/* Gradient overlay */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(184,115,51,0.04) 100%)",
              }}
            />
          </div>

          {/* Rideau droit */}
          <div
            ref={curtainRightRef}
            className="absolute inset-y-0 right-0 w-1/2 overflow-hidden"
            style={{
              background: "rgba(8,8,8,0.98)",
              borderLeft: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            {/* Texte défilant vertical (inversé) */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
              <motion.div
                className="absolute whitespace-nowrap"
                style={{
                  writingMode: "vertical-rl",
                  textOrientation: "mixed",
                  fontSize: "clamp(80px, 15vw, 200px)",
                  fontWeight: 900,
                  color: "rgba(184,115,51,0.03)",
                  letterSpacing: "-0.02em",
                }}
                animate={{ y: ["-50%", "0%"] }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              >
                STUDIO • DIGITAL • VISION • STUDIO • DIGITAL • VISION • 
              </motion.div>
            </div>
            <div
              className="absolute inset-y-0 left-0 w-px"
              style={{ background: "rgba(184,115,51,0.35)" }}
            />
            {/* Gradient overlay */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(-90deg, transparent 0%, rgba(184,115,51,0.04) 100%)",
              }}
            />
          </div>
        </div>

        {/* Badges avec animations wodniack-style */}
        <motion.div
          className="absolute left-6 top-6 z-40"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div
            className="flex items-center gap-2"
            style={{
              border: "1px solid rgba(184,115,51,0.35)",
              background: "rgba(0,0,0,0.45)",
              backdropFilter: "blur(10px)",
              color: "rgba(255,255,255,0.85)",
              borderRadius: 999,
              padding: "10px 16px",
              fontSize: 10,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              fontWeight: 500,
            }}
          >
            <motion.span
              className="w-2 h-2 rounded-full"
              style={{ background: "#22c55e" }}
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            Demo Mode
          </div>
        </motion.div>
        <motion.div
          className="absolute right-6 top-6 z-40"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div
            className="flex items-center gap-2"
            style={{
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(0,0,0,0.35)",
              backdropFilter: "blur(10px)",
              color: "rgba(255,255,255,0.75)",
              borderRadius: 999,
              padding: "10px 16px",
              fontSize: 10,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              fontWeight: 500,
            }}
          >
            <motion.span
              style={{ color: "var(--accent)" }}
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              ◆
            </motion.span>
            Presentation World
          </div>
        </motion.div>
      </div>
    </section>
  );
}
