"use client";

import { useEffect, useRef } from "react";
import styles from "./PlaneCursor.module.css";

export default function PlaneCursor() {
  const plane = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = plane.current;
    const preference = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!element) return;

    let lastX = 0;
    let lastY = 0;
    let settle = 0;
    const hide = () => {
      element.style.opacity = "0";
      document.documentElement.classList.remove("plane-cursor-active");
    };
    const move = (event: PointerEvent) => {
      if (!preference.matches || event.pointerType !== "mouse") return;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const bank = reducedMotion ? 0 : Math.max(-18, Math.min(18, (event.clientX - lastX) * 0.7));
      const pitch = reducedMotion ? 0 : Math.max(-8, Math.min(8, (event.clientY - lastY) * -0.3));
      lastX = event.clientX;
      lastY = event.clientY;
      element.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) rotate(${bank}deg) rotateX(${pitch}deg)`;
      element.style.opacity = "1";
      document.documentElement.classList.add("plane-cursor-active");
      window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        element.style.transform = `translate3d(${lastX}px, ${lastY}px, 0)`;
      }, 120);
    };
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    preference.addEventListener("change", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      preference.removeEventListener("change", hide);
      window.clearTimeout(settle);
      hide();
    };
  }, []);

  return (
    <div ref={plane} className={styles.plane} aria-hidden="true">
      <svg viewBox="0 0 64 88" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="plane-body" x1="20" y1="0" x2="43" y2="0" gradientUnits="userSpaceOnUse"><stop stopColor="#9CAAB4"/><stop offset=".42" stopColor="#F9FAF7"/><stop offset=".7" stopColor="#D9E1E3"/><stop offset="1" stopColor="#788B99"/></linearGradient>
          <linearGradient id="plane-wing" x1="0" y1="24" x2="64" y2="55" gradientUnits="userSpaceOnUse"><stop stopColor="#B9C8CE"/><stop offset=".48" stopColor="#F5F6F2"/><stop offset="1" stopColor="#879AA4"/></linearGradient>
        </defs>
        <path d="M27 26 3 47v8l25-9m9-20 24 21v8l-25-9" fill="url(#plane-wing)" stroke="#667D8A" strokeWidth="1.2" strokeLinejoin="round"/>
        <path d="M28 65 17 76v5l13-4m6-12 11 11v5l-13-4" fill="#B3C2C8" stroke="#667D8A" strokeWidth="1.2" strokeLinejoin="round"/>
        <path d="M32 2c-4 0-6 12-6 22v38c0 10 3 21 6 24 3-3 6-14 6-24V24C38 14 36 2 32 2Z" fill="url(#plane-body)" stroke="#667D8A" strokeWidth="1.2"/>
        <path d="M29 13c.5-4 1.5-7 3-8 1.5 1 2.5 4 3 8l-3 3-3-3Z" fill="#315363"/>
        <path d="M27 29h10M27 33h10" stroke="#F77F00" strokeWidth="2"/>
        <path d="M32 52v26" stroke="#91A3AB" strokeWidth="1"/>
      </svg>
    </div>
  );
}
