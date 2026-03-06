"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const steps = [
      { target: 30, delay: 100, duration: 400 },
      { target: 65, delay: 600, duration: 300 },
      { target: 90, delay: 1000, duration: 400 },
      { target: 100, delay: 1500, duration: 300 },
    ];

    steps.forEach(({ target, delay, duration }) => {
      setTimeout(() => {
        const start = Date.now();
        const startVal = progress;
        const tick = () => {
          const elapsed = Date.now() - start;
          const t = Math.min(elapsed / duration, 1);
          setProgress((p) => {
            const next = startVal + (target - startVal) * (1 - Math.pow(1 - t, 2));
            return Math.max(p, Math.round(next));
          });
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, delay);
    });

    setTimeout(() => setDone(true), 2200);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[9998] flex flex-col items-center justify-center"
          style={{ background: "#080808" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-16"
          >
            <p
              className="font-display text-3xl font-extrabold tracking-[-0.03em] uppercase"
              style={{ color: "var(--fg)" }}
            >
              Eshop
              <span style={{ color: "var(--accent)" }}>Nova</span>
            </p>
          </motion.div>

          {/* Progress track */}
          <div className="w-48 flex flex-col gap-3">
            <div
              className="w-full h-px overflow-hidden"
              style={{ background: "rgba(255,255,255,0.06)" }}
            >
              <motion.div
                className="h-full"
                style={{ background: "var(--accent)" }}
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.3 }}
              />
            </div>
            <div className="flex justify-between items-center">
              <span
                className="text-[10px] uppercase tracking-[0.2em]"
                style={{ color: "rgba(255,255,255,0.2)" }}
              >
                Loading
              </span>
              <span
                className="text-[10px] font-mono"
                style={{ color: "rgba(255,255,255,0.35)" }}
              >
                {progress}%
              </span>
            </div>
          </div>

          {/* Bottom text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.25 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute bottom-8 text-[10px] uppercase tracking-[0.3em]"
            style={{ color: "var(--fg-muted)" }}
          >
            NeureNova — 2026
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
