"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLocale } from "@/contexts/LocaleContext";
import { Reveal, RevealText, LineReveal, GlowBadge, StaggerContainer, StaggerItem } from "@/components/ui/Animations";

export default function InnovationSection() {
  const { t } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  const stats = [
    { label: t.innovation.stats.security, value: t.innovation.stats.securityValue, accent: "var(--accent)" },
    { label: t.innovation.stats.speed, value: t.innovation.stats.speedValue, accent: "var(--accent)" },
    { label: t.innovation.stats.network, value: t.innovation.stats.networkValue, accent: "var(--accent)" },
  ];

  const featureIcons = ["✦", "↗", "◎", "⋈"];

  return (
    <section
      id="innovation"
      ref={sectionRef}
      className="py-32 md:py-44 relative overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* Parallax glow orb */}
      <motion.div
        style={{ y }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at center, rgba(184,115,51,0.08) 0%, rgba(240,236,230,0.03) 40%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </motion.div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative">
        <Reveal>
          <GlowBadge>{t.innovation.badge}</GlowBadge>
        </Reveal>

        <div className="mt-6 mb-14">
          <LineReveal />
        </div>

        {/* Big statement */}
        <div className="mb-20 max-w-4xl">
          <RevealText>
            <h2
              className="font-display text-[clamp(2.2rem,5vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.03em]"
              style={{ color: "var(--fg)" }}
            >
              {t.innovation.title}
            </h2>
          </RevealText>
        </div>

        {/* Two-column description */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 mb-20">
          <Reveal delay={0.15} y={20}>
            <p className="text-base sm:text-lg leading-[1.85]" style={{ color: "var(--fg-secondary)" }}>
              {t.innovation.subtitle}
            </p>
          </Reveal>
          <Reveal delay={0.25} y={20}>
            <p className="text-base sm:text-lg leading-[1.85]" style={{ color: "var(--fg-secondary)" }}>
              {t.innovation.description}
            </p>
          </Reveal>
        </div>

        {/* Features grid */}
        <StaggerContainer className="grid sm:grid-cols-2 gap-0" stagger={0.07}>
          {t.innovation.features.map((feature: string, i: number) => (
            <StaggerItem key={i}>
              <motion.div
                className="py-8 pr-8 group cursor-default"
                style={{ borderTop: "1px solid var(--border)" }}
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <div className="flex items-start gap-4">
                  <span
                    className="text-lg mt-0.5 flex-shrink-0"
                    style={{ color: "var(--accent)" }}
                  >
                    {featureIcons[i % 4]}
                  </span>
                  <div>
                    <span
                      className="text-[10px] font-mono tracking-wider block mb-2"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      0{i + 1}
                    </span>
                    <p
                      className="text-base font-medium leading-relaxed"
                      style={{ color: "var(--fg)" }}
                    >
                      {feature}
                    </p>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Stats row */}
        <div className="mt-20">
          <LineReveal />
          <div className="grid grid-cols-3 gap-0 pt-14">
            {stats.map((stat, i) => (
              <Reveal key={i} delay={0.1 + i * 0.1} y={20}>
                <div
                  className="py-4 pr-6"
                  style={{ borderLeft: i > 0 ? "1px solid var(--border)" : undefined, paddingLeft: i > 0 ? "1.5rem" : 0 }}
                >
                  <p
                    className="font-display text-[clamp(1.8rem,3.5vw,3rem)] font-bold tracking-[-0.04em] mb-1"
                    style={{ color: stat.accent }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-sm" style={{ color: "var(--fg-muted)" }}>
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
