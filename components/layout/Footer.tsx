"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLocale } from "@/contexts/LocaleContext";
import { LineReveal } from "@/components/ui/Animations";

const socials = [
  { label: "X (Twitter)", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "GitHub", href: "#" },
  { label: "Instagram", href: "#" },
];

export default function Footer() {
  const { t } = useLocale();

  return (
    <footer
      className="pt-20 pb-10 relative overflow-hidden"
      style={{ background: "var(--bg-alt)", borderTop: "1px solid var(--border)" }}
    >
      {/* Big watermark text */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none select-none overflow-hidden"
        style={{ opacity: 0.025 }}
      >
        <p
          className="font-display font-extrabold uppercase whitespace-nowrap"
          style={{
            color: "var(--fg)",
            fontSize: "clamp(5rem,15vw,14rem)",
            lineHeight: 0.85,
            letterSpacing: "-0.04em",
          }}
        >
          EshopNova
        </p>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative">
        {/* Top section: brand + columns */}
        <div className="grid md:grid-cols-12 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-7 h-7 rounded flex items-center justify-center"
                style={{ background: "rgba(108,99,255,0.15)", border: "1px solid rgba(108,99,255,0.3)" }}
              >
                <div className="w-2.5 h-2.5 rounded-sm" style={{ background: "var(--accent)" }} />
              </div>
              <p
                className="font-display text-xl font-bold tracking-[-0.02em] uppercase"
                style={{ color: "var(--fg)" }}
              >
                EshopNova
              </p>
            </div>
            <p
              className="text-sm leading-[1.85] max-w-xs mb-8"
              style={{ color: "var(--fg-muted)" }}
            >
              {t.footer.description}
            </p>
            {/* Socials */}
            <div className="flex gap-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="w-9 h-9 flex items-center justify-center text-xs transition-all duration-300"
                  style={{
                    border: "1px solid var(--border)",
                    color: "var(--fg-muted)",
                  }}
                  title={s.label}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--fg)";
                    e.currentTarget.style.borderColor = "var(--border-strong)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--fg-muted)";
                    e.currentTarget.style.borderColor = "var(--border)";
                  }}
                >
                  {s.label[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="md:col-span-7 grid grid-cols-3 gap-8">
            {/* Product */}
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] mb-5" style={{ color: "var(--fg-muted)" }}>
                {t.footer.product}
              </p>
              <div className="space-y-2.5">
                {["Marketplace", "SaaS", "Custom", "API"].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="block text-sm transition-all duration-300 hover:translate-x-1"
                    style={{ color: "var(--fg-secondary)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--fg-secondary)")}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>

            {/* Company */}
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] mb-5" style={{ color: "var(--fg-muted)" }}>
                {t.footer.company}
              </p>
              <div className="space-y-2.5">
                {["NeureNova", "Blog", "Careers"].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="block text-sm transition-all duration-300 hover:translate-x-1"
                    style={{ color: "var(--fg-secondary)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--fg-secondary)")}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>

            {/* Legal */}
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] mb-5" style={{ color: "var(--fg-muted)" }}>
                {t.footer.legal}
              </p>
              <div className="space-y-2.5">
                {[t.footer.privacy, t.footer.terms].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="block text-sm transition-all duration-300 hover:translate-x-1"
                    style={{ color: "var(--fg-secondary)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--fg-secondary)")}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <LineReveal />

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px]" style={{ color: "var(--fg-muted)" }}>
            © {new Date().getFullYear()} EshopNova — A NeureNova Company. {t.footer.rights}
          </p>
          <p className="text-[11px] tracking-[0.1em] uppercase" style={{ color: "var(--fg-muted)" }}>
            Crafted with obsession █
          </p>
        </div>
      </div>
    </footer>
  );
}
