"use client";

import { useEffect, useRef } from "react";

type Particle = { left: number; top: number; size: number; delay: number; opacity: number };

export default function SpaceAtmosphere() {
  const rootRef = useRef<HTMLDivElement>(null);
  const particles: Particle[] = Array.from({ length: 26 }, (_, index) => ({
    left: (index * 37 + 11) % 100,
    top: (index * 53 + 7) % 100,
    size: 1 + (index % 3),
    delay: (index % 8) * 0.7,
    opacity: 0.25 + (index % 5) * 0.12,
  }));

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = rootRef.current;
    if (!root || media.matches) return;

    const onPointerMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2;
      const y = (event.clientY / window.innerHeight - 0.5) * 2;
      root.style.setProperty("--parallax-x", `${x * 14}px`);
      root.style.setProperty("--parallax-y", `${y * 14}px`);
      root.style.setProperty("--parallax-x-soft", `${x * 7}px`);
      root.style.setProperty("--parallax-y-soft", `${y * 7}px`);
    };

    const tiltTargets = Array.from(document.querySelectorAll<HTMLElement>("[data-tilt]"));
    const onTilt = (event: PointerEvent) => {
      const target = event.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      target.style.setProperty("--tilt-x", `${(-y * 5).toFixed(2)}deg`);
      target.style.setProperty("--tilt-y", `${(x * 5).toFixed(2)}deg`);
      target.style.setProperty("--glow-x", `${((x + 0.5) * 100).toFixed(1)}%`);
      target.style.setProperty("--glow-y", `${((y + 0.5) * 100).toFixed(1)}%`);
    };
    const resetTilt = (event: PointerEvent) => {
      const target = event.currentTarget as HTMLElement;
      target.style.setProperty("--tilt-x", "0deg");
      target.style.setProperty("--tilt-y", "0deg");
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    tiltTargets.forEach((target) => {
      target.addEventListener("pointermove", onTilt);
      target.addEventListener("pointerleave", resetTilt);
    });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      tiltTargets.forEach((target) => {
        target.removeEventListener("pointermove", onTilt);
        target.removeEventListener("pointerleave", resetTilt);
      });
    };
  }, []);

  return (
    <div ref={rootRef} className="space-atmosphere" aria-hidden="true">
      <div className="particle-field">
        {particles.map((particle, index) => (
          <i key={index} style={{ left: `${particle.left}%`, top: `${particle.top}%`, width: particle.size, height: particle.size, opacity: particle.opacity, animationDelay: `${particle.delay}s` }} />
        ))}
      </div>
      <div className="orbital-halo halo-one" /><div className="orbital-halo halo-two" />
    </div>
  );
}
