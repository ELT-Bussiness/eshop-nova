"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocale } from "@/contexts/LocaleContext";
import { Reveal, RevealText, LineReveal, GlowBadge, StaggerContainer, StaggerItem } from "@/components/ui/Animations";

export default function ServicesSection() {
  const { t } = useLocale();
  const [active, setActive] = useState(0);

  const serviceAccents = ["var(--accent)", "var(--accent)", "var(--accent)"];

  const services = [
    { num: "01", data: t.services.custom, icon: "\u2692", accent: serviceAccents[0] },
    { num: "02", data: t.services.saas, icon: "\u26a1", accent: serviceAccents[1] },
    { num: "03", data: t.services.marketplace, icon: "\u22c6", accent: serviceAccents[2] },
  ];

  return (
    <section
      id="services"
      className="py-32 md:py-44 relative overflow-hidden"
      style={{ background: "var(--bg-alt)" }}
    >
      {/* Background accent blob */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(184,115,51,0.10) 0%, transparent 70%)",
          filter: "blur(80px)",
          transition: "background 0.8s ease",
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative">
        {/* Badge */}
        <Reveal>
          <GlowBadge>{t.services.badge}</GlowBadge>
        </Reveal>

        <div className="mt-6 mb-14">
          <LineReveal />
        </div>

        {/* Title */}
        <div className="mt-0 mb-20">
          <RevealText>
            <h2
              className="font-display text-[clamp(2.2rem,5vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.03em] max-w-2xl"
              style={{ color: "var(--fg)" }}
            >
              {t.services.title}
            </h2>
          </RevealText>
        </div>

        {/* Services layout */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left: tabs */}
          <div className="lg:col-span-5 space-y-0">
            {services.map((service, i) => (
              <React.Fragment key={i}>
                <button
                  onClick={() => setActive(i)}
                  className="w-full text-left group outline-none"
                >
                  <div
                    className="flex items-start gap-5 py-8 transition-all duration-500 relative"
                    style={{ opacity: active === i ? 1 : 0.38 }}
                  >
                    {/* Accent bar */}
                    <motion.div
                      className="absolute left-0 top-0 bottom-0 w-0.5"
                      animate={{
                        background: active === i ? service.accent : "transparent",
                        opacity: active === i ? 1 : 0,
                      }}
                      transition={{ duration: 0.4 }}
                    />

                    <span
                      className="text-xs font-mono tracking-wider mt-1.5 flex-shrink-0 pl-4"
                      style={{ color: active === i ? service.accent : "var(--fg-muted)" }}
                    >
                      {service.num}
                    </span>
                    <div className="flex-1">
                      <h3
                        className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] mb-2"
                        style={{ color: "var(--fg)" }}
                      >
                        {service.data.title}
                      </h3>
                      <AnimatePresence mode="wait">
                        {active === i && (
                          <motion.p
                            key={i}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                            className="leading-[1.8] text-sm"
                            style={{ color: "var(--fg-secondary)" }}
                          >
                            {service.data.description}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </button>
                <div className="h-px" style={{ background: "var(--border)" }} />
              </React.Fragment>
            ))}
          </div>

          {/* Right: visual feature card */}
          <div className="lg:col-span-7 flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="w-full"
              >
                {/* Card */}
                <div
                  className="relative p-8 sm:p-12 glass overflow-hidden"
                >
                  {/* Gradient top accent */}
                  <div
                    className="absolute inset-x-0 top-0 h-0.5"
                    style={{ background: `linear-gradient(90deg, ${services[active].accent}, transparent)` }}
                  />

                  {/* Number watermark */}
                  <div
                    className="absolute right-8 top-4 font-display text-[8rem] font-extrabold leading-none select-none pointer-events-none"
                    style={{ color: "rgba(255,255,255,0.03)" }}
                  >
                    {services[active].num}
                  </div>

                  <div
                    className="inline-flex items-center gap-2 px-3 py-1 rounded mb-6 text-xs uppercase tracking-[0.15em]"
                    style={{
                      background: `${services[active].accent}15`,
                      border: `1px solid ${services[active].accent}30`,
                      color: services[active].accent,
                    }}
                  >
                    {services[active].data.title}
                  </div>

                  <StaggerContainer className="space-y-3">
                    {services[active].data.features.map((feature: string, fi: number) => (
                      <StaggerItem key={fi}>
                        <div className="flex items-center gap-3">
                          <span
                            className="w-1 h-1 rounded-full flex-shrink-0"
                            style={{ background: services[active].accent }}
                          />
                          <span
                            className="text-sm"
                            style={{ color: "var(--fg-secondary)" }}
                          >
                            {feature}
                          </span>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
