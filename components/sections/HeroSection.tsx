"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useLocale } from "@/contexts/LocaleContext";
import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

function ScrambleText({ text, className }: { text: string; className?: string }) {
  const [display, setDisplay] = useState(text);
  const [revealed, setRevealed] = useState(false);
  const frameRef = useRef(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      let iter = 0;
      const interval = setInterval(() => {
        setDisplay(
          text
            .split("")
            .map((char, idx) => {
              if (idx < iter) return text[idx];
              if (char === " ") return " ";
              return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
            .join("")
        );
        iter += 0.5;
        if (iter >= text.length) {
          clearInterval(interval);
          setDisplay(text);
          setRevealed(true);
        }
      }, 30);
      return () => clearInterval(interval);
    }, 800);
    return () => clearTimeout(timeout);
  }, [text]);

  return <span className={className}>{display}</span>;
}

export default function HeroSection() {
  const { t } = useLocale();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });
  const rotateX = useTransform(springY, [-300, 300], [4, -4]);
  const rotateY = useTransform(springX, [-300, 300], [-4, 4]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { innerWidth, innerHeight } = window;
    mouseX.set(e.clientX - innerWidth / 2);
    mouseY.set(e.clientY - innerHeight / 2);
  };

  const stats = [
    { value: "500+", label: "Boutiques actives" },
    { value: "99.9%", label: "Uptime garanti" },
    { value: "3s", label: "Mise en ligne" },
  ];

  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* WebGL Background */}
      <div className="absolute inset-0 z-0">
        <HeroScene />
      </div>

      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(184,115,51,0.08) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(240,236,230,0.03) 0%, transparent 60%), linear-gradient(to bottom, transparent 52%, rgba(8,8,8,0.95) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Top badge */}
        <div className="flex-1 flex items-center justify-center pt-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col items-center text-center px-6"
          >
            {/* Pill badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 text-xs uppercase tracking-[0.2em]"
              style={{
                background: "rgba(184,115,51,0.10)",
                border: "1px solid rgba(184,115,51,0.24)",
                color: "var(--accent)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--accent)" }} />
              NeureNova — Commerce Platform
            </motion.div>

            {/* Giant headline */}
            <motion.div
              style={{ rotateX, rotateY, transformPerspective: 1200 }}
              className="mb-6"
            >
              <div className="overflow-hidden mb-2">
                <motion.h1
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-[clamp(3.5rem,10vw,9rem)] font-extrabold leading-[0.88] tracking-[-0.04em]"
                  style={{ color: "var(--fg)" }}
                >
                  <ScrambleText text="ESHOPNOVA" />
                </motion.h1>
              </div>
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-[clamp(3.5rem,10vw,9rem)] font-extrabold leading-[0.88] tracking-[-0.04em] gradient-text-accent"
                >
                  L&apos;AVENIR
                </motion.h1>
              </div>
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.78, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-[clamp(3.5rem,10vw,9rem)] font-extrabold leading-[0.88] tracking-[-0.04em]"
                  style={{ color: "var(--fg)", opacity: 0.25 }}
                >
                  DU COMMERCE
                </motion.h1>
              </div>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-base sm:text-lg leading-relaxed max-w-xl"
              style={{ color: "var(--fg-secondary)" }}
            >
              {t.hero.subtitle}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.15, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-col sm:flex-row items-center gap-4 mt-10"
            >
              <a
                href="#services"
                className="group relative inline-flex items-center gap-3 px-8 py-4 text-sm uppercase tracking-[0.18em] font-medium overflow-hidden"
                style={{
                  background: "var(--accent)",
                  color: "#fff",
                }}
              >
                <span className="relative z-10">{t.hero.cta}</span>
                <svg className="relative z-10 w-4 h-4" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 px-8 py-4 text-sm uppercase tracking-[0.18em] font-medium transition-all duration-500"
                style={{
                  background: "transparent",
                  color: "var(--fg-secondary)",
                  border: "1px solid var(--border-strong)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--fg)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--fg-secondary)";
                  e.currentTarget.style.borderColor = "var(--border-strong)";
                }}
              >
                {t.hero.ctaSecondary}
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats bar at bottom */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.4 }}
          className="relative z-10 px-6 md:px-12 pb-12"
        >
          <div
            className="max-w-[1400px] mx-auto grid grid-cols-3 gap-0"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            {stats.map((s, i) => (
              <div key={i} className="pt-6 pr-6">
                <p
                  className="font-display text-2xl sm:text-3xl font-bold mb-1"
                  style={{ color: "var(--fg)" }}
                >
                  {s.value}
                </p>
                <p className="text-xs uppercase tracking-[0.15em]" style={{ color: "var(--fg-muted)" }}>
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-12 right-6 md:right-12 flex flex-col items-center gap-3 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
      >
        <span
          className="text-[10px] uppercase tracking-[0.25em]"
          style={{ color: "var(--fg-muted)", writingMode: "vertical-rl" }}
        >
          scroll
        </span>
        <motion.div
          className="w-px h-12"
          style={{ background: "var(--border-strong)" }}
          animate={{ scaleY: [0, 1, 0], originY: 0 }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
