import { AboutSection, ContactSection, ProjectSection, SkillsSection } from "./components/InteractiveSections";
import Navigation from "./components/Navigation";
import SpaceAtmosphere from "./components/SpaceAtmosphere";

function CodeIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.82a9.6 9.6 0 0 1 2.5.34c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M5.37 7.78H1.94V22h3.43V7.78ZM3.66 2A2.04 2.04 0 1 0 3.66 6.08 2.04 2.04 0 0 0 3.66 2ZM22.06 13.67c0-4.24-2.26-6.21-5.28-6.21a4.56 4.56 0 0 0-4.14 2.28V7.78H9.21V22h3.43v-7.06c0-1.86.35-3.67 2.66-3.67 2.28 0 2.31 2.13 2.31 3.79V22h3.43l.02-8.33Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#050816] text-slate-100">
      <SpaceAtmosphere />
      <Navigation />

      <main>
        <section id="home" className="hero-grid relative flex min-h-screen items-center px-6 pt-24">
          <div className="nebula absolute left-[55%] top-[18%] h-96 w-96 rounded-full" aria-hidden="true" />
          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/5 px-4 py-2 font-mono text-xs text-cyan-200">
                <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_12px_#67e8f9]" /> SYSTEM.STATUS: ONLINE
              </div>
              <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">Kodla <span className="gradient-text">Evreni</span><br />İnşa Ediyorum.</h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">Kullanıcı odaklı dijital deneyimler, dayanıklı sistemler ve akıllı otomasyonlar tasarlayan full-stack yazılımcı.</p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#projects" className="group inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-5 py-3.5 text-sm font-bold text-[#050816] shadow-[0_0_30px_rgba(103,232,249,.25)] transition hover:-translate-y-1 hover:bg-white">Projeleri Keşfet <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" /></a>
                <a href="#contact" className="rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-1 hover:border-violet-400/50 hover:bg-violet-400/10">İletişime Geç</a>
              </div>
            </div>
            <div className="relative hidden justify-center lg:flex" aria-hidden="true"><div className="orbit-shell"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="core"><CodeIcon className="h-16 w-16" /></div></div></div>
          </div>
        </section>

        <AboutSection />

        <SkillsSection />
        <ProjectSection />
        <ContactSection />
      </main>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
          <p className="font-mono text-xs text-slate-500">© 2026 dev.orbit — Built beyond the atmosphere.</p>
          <div className="flex gap-3"><a href="#" aria-label="GitHub" className="footer-icon"><GithubIcon /></a><a href="#" aria-label="LinkedIn" className="footer-icon"><LinkedinIcon /></a></div>
        </div>
      </footer>
    </div>
  );
}
