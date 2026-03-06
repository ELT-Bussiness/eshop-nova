"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLocale } from "@/contexts/LocaleContext";
import { RevealText, GlowBadge } from "@/components/ui/Animations";

export default function CTASection() {
  const { t } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1, 0.94]);

  const marqueeItems = [
    "Créez votre empire",
    "E-Commerce",
    "Marketplace",
    "SaaS Boutiques",
    "Réseau B2B",
    "NeureNova",
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="py-32 md:py-44 relative overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* Background animated gradient */}
      <div
        className="absolute inset-0 animated-gradient pointer-events-none opacity-60"
      />

      {/* Radial accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 45%, rgba(184,115,51,0.10) 0%, transparent 70%)",
        }}
      />

      {/* Marquee */}
      <div className="relative z-0 mb-16 marquee select-none" style={{ opacity: 0.04 }}>
        <div className="marquee-inner">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="font-display text-[clamp(3rem,8vw,9rem)] font-extrabold uppercase tracking-tight mx-8 whitespace-nowrap"
              style={{ color: "var(--fg)" }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <motion.div
        style={{ scale }}
        className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12"
      >
        {/* Centered card */}
        <div
          className="relative max-w-4xl mx-auto p-12 sm:p-20 text-center glass"
        >
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-8 h-px" style={{ background: "var(--accent)" }} />
          <div className="absolute top-0 left-0 w-px h-8" style={{ background: "var(--accent)" }} />
          <div className="absolute bottom-0 right-0 w-8 h-px" style={{ background: "var(--accent)" }} />
          <div className="absolute bottom-0 right-0 w-px h-8" style={{ background: "var(--accent)" }} />

          <div className="flex justify-center mb-8">
            <GlowBadge>EshopNova 2026</GlowBadge>
          </div>

          <div className="mb-8">
            <RevealText>
              <h2
                className="font-display text-[clamp(2.2rem,5vw,5rem)] font-extrabold leading-[1.0] tracking-[-0.04em]"
                style={{ color: "var(--fg)" }}
              >
                {t.cta.title}
              </h2>
            </RevealText>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-12"
            style={{ color: "var(--fg-secondary)" }}
          >
            {t.cta.subtitle}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#"
              className="group relative inline-flex items-center justify-center gap-3 px-10 py-4 text-sm uppercase tracking-[0.18em] font-medium overflow-hidden"
              style={{ background: "var(--accent)", color: "#fff" }}
            >
              <span className="relative z-10 flex items-center gap-3">
                {t.cta.primary}
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>

            <a
              href="#"
              className="group inline-flex items-center gap-3 px-10 py-4 text-sm uppercase tracking-[0.18em] font-medium transition-all duration-500"
              style={{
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
              {t.cta.secondary}
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
