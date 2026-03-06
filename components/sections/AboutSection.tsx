"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLocale } from "@/contexts/LocaleContext";
import { Reveal, RevealText, LineReveal, Counter, GlowBadge, StaggerContainer, StaggerItem } from "@/components/ui/Animations";

export default function AboutSection() {
  const { t } = useLocale();

  const pillars = [
    { num: "01", title: t.about.vision, text: t.about.visionText, accent: "var(--accent)" },
    { num: "02", title: t.about.mission, text: t.about.missionText, accent: "var(--accent)" },
    { num: "03", title: t.about.values, text: t.about.valuesText, accent: "var(--accent)" },
  ];

  const metrics = [
    { value: 500, suffix: "+", label: "Boutiques" },
    { value: 50, suffix: "+", label: "Pays actifs" },
    { value: 99, suffix: ".9%", label: "Uptime" },
    { value: 3, suffix: "s", label: "Déploiement" },
  ];

  return (
    <section id="about" className="py-32 md:py-44 relative overflow-hidden" style={{ background: "var(--bg)" }}>
      {/* Subtle grid background */}
      <div className="absolute inset-0 grid-lines opacity-30 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative">
        {/* Badge + line */}
        <Reveal>
          <GlowBadge>{t.about.badge}</GlowBadge>
        </Reveal>

        <div className="mt-6 mb-14">
          <LineReveal color="var(--border)" />
        </div>

        {/* Two-column header */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-24 mb-24">
          <RevealText delay={0.1}>
            <h2
              className="font-display text-[clamp(2.2rem,5vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.03em]"
              style={{ color: "var(--fg)" }}
            >
              {t.about.title}
              <span className="gradient-text-accent"> .</span>
            </h2>
          </RevealText>

          <Reveal delay={0.25} y={20}>
            <p
              className="text-base sm:text-lg leading-[1.85] mt-2"
              style={{ color: "var(--fg-secondary)" }}
            >
              {t.about.description}
            </p>
          </Reveal>
        </div>

        {/* Metrics row */}
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-0 mb-24" stagger={0.08}>
          {metrics.map((m, i) => (
            <StaggerItem key={i}>
              <div
                className="py-8 px-6"
                style={{
                  borderTop: "1px solid var(--border)",
                  borderLeft: i > 0 ? "1px solid var(--border)" : undefined,
                }}
              >
                <p
                  className="font-display text-[clamp(2rem,3.5vw,3.5rem)] font-bold mb-1 tracking-[-0.04em]"
                  style={{ color: "var(--fg)" }}
                >
                  <Counter value={m.value} suffix={m.suffix} />
                </p>
                <p
                  className="text-[11px] uppercase tracking-[0.2em]"
                  style={{ color: "var(--fg-muted)" }}
                >
                  {m.label}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Pillars */}
        <div className="space-y-0">
          {pillars.map((pillar, i) => (
            <React.Fragment key={i}>
              <LineReveal delay={i * 0.08} />
              <Reveal delay={0.1 + i * 0.1} y={15}>
                <div className="grid md:grid-cols-12 gap-6 py-10 md:py-14 group">
                  <div className="md:col-span-1">
                    <span
                      className="text-xs font-mono tracking-wider block"
                      style={{ color: pillar.accent }}
                    >
                      {pillar.num}
                    </span>
                  </div>
                  <div className="md:col-span-4">
                    <h3
                      className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] transition-colors duration-300 group-hover:text-[var(--accent)]"
                      style={{ color: "var(--fg)" }}
                    >
                      {pillar.title}
                    </h3>
                  </div>
                  <div className="md:col-span-7">
                    <p
                      className="leading-[1.85] max-w-xl"
                      style={{ color: "var(--fg-secondary)" }}
                    >
                      {pillar.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            </React.Fragment>
          ))}
          <LineReveal />
        </div>
      </div>
    </section>
  );
}
