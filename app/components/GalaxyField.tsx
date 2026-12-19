"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; z: number; pz: number };

function seeded(index: number) {
  let value = (index * 16807) % 2147483647;
  if (value <= 0) value += 2147483646;
  return (value - 1) / 2147483646;
}

export default function GalaxyField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let cameraX = 0;
    let cameraY = 0;
    let stars: Star[] = [];

    const resize = () => {
      const density = Math.min(window.devicePixelRatio, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * density;
      canvas.height = height * density;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(density, 0, 0, density, 0, 0);
      stars = Array.from({ length: width < 700 ? 240 : 480 }, (_, index) => {
        const z = 1 + seeded(index * 3 + 1) * 900;
        return { x: (seeded(index * 3 + 2) - 0.5) * width * 1.8, y: (seeded(index * 3 + 3) - 0.5) * height * 1.8, z, pz: z };
      });
    };

    const resetStar = (star: Star, index: number) => {
      star.z = 900;
      star.pz = star.z;
      star.x = (seeded(index * 5 + 11) - 0.5) * width * 1.8;
      star.y = (seeded(index * 5 + 13) - 0.5) * height * 1.8;
    };

    const onPointer = (event: PointerEvent) => {
      pointerX = event.clientX / width - 0.5;
      pointerY = event.clientY / height - 0.5;
    };

    const draw = () => {
      cameraX += (pointerX - cameraX) * 0.025;
      cameraY += (pointerY - cameraY) * 0.025;
      context.clearRect(0, 0, width, height);
      const cx = width / 2 + cameraX * 34;
      const cy = height / 2 + cameraY * 24;
      const nebulaPulse = reducedMotion.matches ? 0 : Math.sin(performance.now() * 0.00018) * 0.035;
      context.save();
      context.globalCompositeOperation = "screen";
      const glow = context.createRadialGradient(cx + width * 0.22, cy - height * 0.12, 0, cx + width * 0.22, cy - height * 0.12, width * 0.46);
      glow.addColorStop(0, `rgba(56,189,248,${0.055 + nebulaPulse})`);
      glow.addColorStop(0.45, "rgba(76,29,149,0.035)");
      glow.addColorStop(1, "rgba(3,4,10,0)");
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);
      context.restore();
      const scrollDepth = Math.min(window.scrollY * 0.00012, 0.12);
      const speed = reducedMotion.matches ? 0 : 0.8 + scrollDepth * 5;

      stars.forEach((star, index) => {
        star.pz = star.z;
        star.z -= speed;
        if (star.z < 1) resetStar(star, index);
        const scale = 260 / star.z;
        const previousScale = 260 / star.pz;
        const x = cx + star.x * scale;
        const y = cy + star.y * scale;
        const px = cx + star.x * previousScale;
        const py = cy + star.y * previousScale;
        if (x < -80 || x > width + 80 || y < -80 || y > height + 80) resetStar(star, index);
        const alpha = Math.max(0.16, Math.min(0.82, (1 - star.z / 950) * 0.9));
        context.beginPath();
        context.moveTo(px, py);
        context.lineTo(x, y);
        const tint = index % 17 === 0 ? `rgba(196,181,253,${alpha})` : index % 11 === 0 ? `rgba(103,232,249,${alpha})` : `rgba(215,235,255,${alpha})`;
        context.strokeStyle = tint;
        context.lineWidth = star.z < 180 ? 1.25 : 0.55;
        context.stroke();
      });

      if (!reducedMotion.matches) frame = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    const tiltTargets = Array.from(document.querySelectorAll<HTMLElement>("[data-tilt]"));
    const onTilt = (event: PointerEvent) => {
      if (reducedMotion.matches) return;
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
    tiltTargets.forEach((target) => {
      target.addEventListener("pointermove", onTilt);
      target.addEventListener("pointerleave", resetTilt);
    });
    draw();
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      tiltTargets.forEach((target) => {
        target.removeEventListener("pointermove", onTilt);
        target.removeEventListener("pointerleave", resetTilt);
      });
    };
  }, []);

  return (
    <div className="galaxy-field" aria-hidden="true">
      <div className="galaxy-nebula nebula-cyan" />
      <div className="galaxy-nebula nebula-violet" />
      <div className="galaxy-grid" />
      <canvas ref={canvasRef} />
    </div>
  );
}
