"use client";

import { useEffect, useState } from "react";

const links = [
  ["Hakkımda", "about"],
  ["Projeler", "projects"],
  ["Teknolojiler", "tech"],
  ["İletişim", "contact"],
] as const;

export default function Navigation() {
  const [active, setActive] = useState("home");
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = ["home", ...links.map(([, id]) => id)];
    const update = () => {
      const marker = window.scrollY + 180;
      let current = "home";
      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= marker) current = id;
      });
      setActive(current);
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-4 sm:pt-4">
      <nav className="nav-shell mx-auto max-w-6xl" aria-label="Ana navigasyon">
        <a href="#home" className="font-mono text-base font-bold tracking-tight text-white sm:text-lg"><span className="text-cyan-300">&lt;/&gt;</span> dev.orbit</a>
        <button type="button" className="nav-menu-button" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)} aria-label={open ? "Menüyü kapat" : "Menüyü aç"}>
          <span /><span />
        </button>
        <div className="hidden items-center gap-7 md:flex">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={active === id ? "nav-link active" : "nav-link"} aria-current={active === id ? "page" : undefined}>{label}</a>
          ))}
        </div>
        {open && (
          <div id="mobile-navigation" className="mobile-navigation">
            {links.map(([label, id]) => (
              <a key={id} href={`#${id}`} className={active === id ? "active" : ""} onClick={() => setOpen(false)}>{label}</a>
            ))}
          </div>
        )}
        <div className="nav-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
      </nav>
    </header>
  );
}
