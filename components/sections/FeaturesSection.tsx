"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLocale } from "@/contexts/LocaleContext";
import { Reveal, RevealText, LineReveal, GlowBadge } from "@/components/ui/Animations";

const cardAccents = ["var(--accent)"];

export default function FeaturesSection() {
  const { t } = useLocale();

  return (
    <section
      id="features"
      className="py-32 md:py-44 relative overflow-hidden"
      style={{ background: "var(--bg-alt)" }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Badge */}
        <Reveal>
          <GlowBadge>{t.features.badge}</GlowBadge>
        </Reveal>

        <div className="mt-6 mb-14">
          <LineReveal />
        </div>

        {/* Title + subtitle */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 mb-20">
          <RevealText>
            <h2
              className="font-display text-[clamp(2.2rem,5vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.03em]"
              style={{ color: "var(--fg)" }}
            >
              {t.features.title}
            </h2>
          </RevealText>

          <Reveal delay={0.2} y={20}>
            <p
              className="text-base sm:text-lg leading-[1.85] mt-2"
              style={{ color: "var(--fg-secondary)" }}
            >
              {t.features.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: "var(--border)" }}>
          {t.features.items.map((feature: { title: string; description: string }, i: number) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="relative p-8 sm:p-10 h-full group"
              style={{ background: "var(--bg-alt)" }}
            >
              {/* Top accent line that grows on hover */}
              <motion.div
                className="absolute inset-x-0 top-0 h-0.5"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.05 }}
                style={{
                  background: cardAccents[i % cardAccents.length],
                  transformOrigin: "left",
                }}
              />

              {/* Number */}
              <span
                className="text-[10px] font-mono tracking-[0.2em] block mb-6"
                style={{ color: cardAccents[i % cardAccents.length] }}
              >
                0{i + 1}
              </span>

              <h3
                className="font-display text-lg sm:text-xl font-bold mb-3 tracking-[-0.02em]"
                style={{ color: "var(--fg)" }}
              >
                {feature.title}
              </h3>
              <p
                className="text-sm leading-[1.85]"
                style={{ color: "var(--fg-secondary)" }}
              >
                {feature.description}
              </p>

              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500"
                style={{
                  background: `radial-gradient(ellipse at 50% 100%, ${cardAccents[i % cardAccents.length]}08 0%, transparent 70%)`,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
