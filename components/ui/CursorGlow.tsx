"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorGlow() {
  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);
  const dotX = useMotionValue(-200);
  const dotY = useMotionValue(-200);

  const springConfig = { stiffness: 100, damping: 18, mass: 0.5 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  const [hovered, setHovered] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const isMobile = window.matchMedia("(pointer: coarse)").matches;
    if (isMobile) return;

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const enter = () => setIsVisible(true);
    const leave = () => setIsVisible(false);
    const down = () => setClicking(true);
    const up = () => setClicking(false);

    const checkHover = (e: MouseEvent) => {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      if (el) {
        const tag = (el as HTMLElement).tagName;
        const cursor = window.getComputedStyle(el).cursor;
        setHovered(
          tag === "A" || tag === "BUTTON" ||
          cursor === "pointer" ||
          el.closest("a, button") !== null
        );
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mousemove", checkHover);
    window.addEventListener("mouseenter", enter);
    window.addEventListener("mouseleave", leave);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousemove", checkHover);
      window.removeEventListener("mouseenter", enter);
      window.removeEventListener("mouseleave", leave);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, [isVisible]);

  return (
    <>
      {/* Large trailing circle */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? 1 : 0,
        }}
        animate={{
          width: hovered ? 64 : clicking ? 20 : 36,
          height: hovered ? 64 : clicking ? 20 : 36,
          background: hovered
            ? "rgba(184,115,51,0.14)"
            : "transparent",
          border: hovered
            ? "1.5px solid rgba(184,115,51,0.65)"
            : "1.5px solid rgba(255,255,255,0.35)",
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      />
      {/* Small instant dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full w-1.5 h-1.5"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          background: hovered ? "var(--accent)" : "var(--fg)",
          opacity: isVisible ? 1 : 0,
          scale: clicking ? 0.5 : 1,
        }}
      />
    </>
  );
}
