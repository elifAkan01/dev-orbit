"use client";

import { PointerEvent, useRef } from "react";

export default function OrbitalCore() {
  const coreRef = useRef<HTMLDivElement>(null);

  function move(event: PointerEvent<HTMLDivElement>) {
    const core = coreRef.current;
    if (!core || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = core.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    core.style.setProperty("--core-x", `${(-y * 9).toFixed(2)}deg`);
    core.style.setProperty("--core-y", `${(x * 9).toFixed(2)}deg`);
    core.style.setProperty("--spot-x", `${((x + 0.5) * 100).toFixed(1)}%`);
    core.style.setProperty("--spot-y", `${((y + 0.5) * 100).toFixed(1)}%`);
  }

  function reset() {
    const core = coreRef.current;
    if (!core) return;
    core.style.setProperty("--core-x", "0deg");
    core.style.setProperty("--core-y", "0deg");
  }

  return (
    <div ref={coreRef} className="orbital-core" onPointerMove={move} onPointerLeave={reset} aria-hidden="true">
      <div className="core-aura" />
      <div className="ring ring-one"><i /></div>
      <div className="ring ring-two"><i /></div>
      <div className="ring ring-three"><i /></div>
      <div className="core-glass"><span>EA</span></div>
    </div>
  );
}
