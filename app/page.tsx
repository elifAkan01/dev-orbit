"use client";

import { FormEvent, useState } from "react";

type IconProps = { className?: string };

function CodeIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GithubIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.82a9.6 9.6 0 0 1 2.5.34c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function LinkedinIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M5.37 7.78H1.94V22h3.43V7.78ZM3.66 2A2.04 2.04 0 1 0 3.66 6.08 2.04 2.04 0 0 0 3.66 2ZM22.06 13.67c0-4.24-2.26-6.21-5.28-6.21a4.56 4.56 0 0 0-4.14 2.28V7.78H9.21V22h3.43v-7.06c0-1.86.35-3.67 2.66-3.67 2.28 0 2.31 2.13 2.31 3.79V22h3.43l.02-8.33Z" />
    </svg>
  );
}

const projects = [
  { title: "Nexus Analytics", category: "Web", description: "Gerçek zamanlı verileri tek ekrandan izleyen ölçeklenebilir analiz panosu.", tech: ["Next.js", "TypeScript", "D3.js"], detail: "Nexus Analytics; çoklu veri kaynaklarını birleştirir, canlı dashboard'lar sunar ve rol tabanlı erişim kontrolüyle ekiplerin metrikleri güvenli biçimde paylaşmasına olanak tanır." },
  { title: "Orbit Mobile", category: "Mobil", description: "Ekibin görevlerini ve projelerini hareket halindeyken yöneten mobil deneyim.", tech: ["React Native", "Expo", "Firebase"], detail: "React Native tabanlı Orbit Mobile, çevrimdışı görev senkronizasyonu, anlık bildirimler ve ekipler arası hızlı iş akışları sağlar." },
  { title: "Neural Scout", category: "AI/Otomasyon", description: "Belgeleri sınıflandırıp özetleyen akıllı yapay zekâ asistanı.", tech: ["Python", "LLM", "FastAPI"], detail: "Neural Scout, kurumsal belgeleri indeksler, bağlama duyarlı özetler çıkarır ve güvenilir kaynak referanslarıyla yanıtlar üretir." },
  { title: "Pulse Commerce", category: "Web", description: "Performans odaklı, yüksek dönüşümlü modern e-ticaret deneyimi.", tech: ["Next.js", "Stripe", "PostgreSQL"], detail: "Pulse Commerce; hızlı katalog deneyimi, güvenli ödeme akışı, envanter yönetimi ve kampanya araçlarını tek platformda birleştirir." },
  { title: "Zenith Desktop", category: "Mobil", description: "Masaüstü ortamında üretkenliği artıran hafif otomasyon merkezi.", tech: ["C#", ".NET", "Electron"], detail: "Zenith Desktop, tekrarlayan masaüstü işlerini otomatikleştirir, uygulama kısayollarını yönetir ve sistem kullanımını raporlar." },
  { title: "AutoPilot Flow", category: "AI/Otomasyon", description: "Tekrarlayan operasyonları görsel olarak kurup izleyen otomasyon motoru.", tech: ["Python", "Docker", "Redis"], detail: "AutoPilot Flow, olay tabanlı tetikleyicilerle iş akışlarını görsel olarak tasarlamaya, sürümlemeye ve konteynerize etmeye olanak tanır." },
] as const;

const categories = ["Tümü", "Web", "Mobil", "AI/Otomasyon"] as const;

export default function Home() {
  const [category, setCategory] = useState<(typeof categories)[number]>("Tümü");
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  const [sent, setSent] = useState(false);
  const filteredProjects = category === "Tümü" ? projects : projects.filter((project) => project.category === category);

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSent(true);
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#050816] text-slate-100">
      <div className="stars" aria-hidden="true" />
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4">
        <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-[#090d20]/75 px-5 py-3 shadow-[0_8px_32px_rgba(0,0,0,.35)] backdrop-blur-xl">
          <a href="#home" className="font-mono text-lg font-bold tracking-tight text-white">
            <span className="text-cyan-300">&lt;/&gt;</span> dev.orbit
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {[["Hakkımda", "#about"], ["Projeler", "#projects"], ["Teknolojiler", "#tech"], ["İletişim", "#contact"]].map(([label, href]) => (
              <a key={href} href={href} className="text-sm text-slate-300 transition hover:text-cyan-300">{label}</a>
            ))}
          </div>
          <a href="#contact" className="rounded-lg border border-cyan-300/30 bg-cyan-300/10 px-3 py-2 font-mono text-xs text-cyan-200 md:hidden">İletişim</a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero-grid relative flex min-h-screen items-center px-6 pt-24">
          <div className="nebula absolute left-[55%] top-[18%] h-96 w-96 rounded-full" aria-hidden="true" />
          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/5 px-4 py-2 font-mono text-xs text-cyan-200">
                <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_12px_#67e8f9]" /> SYSTEM.STATUS: ONLINE
              </div>
              <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Kodla <span className="gradient-text">Evreni</span><br />İnşa Ediyorum.
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
                Kullanıcı odaklı dijital deneyimler, dayanıklı sistemler ve akıllı otomasyonlar tasarlayan full-stack yazılımcı.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#projects" className="group inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-5 py-3.5 text-sm font-bold text-[#050816] shadow-[0_0_30px_rgba(103,232,249,.25)] transition hover:-translate-y-1 hover:bg-white">
                  Projeleri Keşfet <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>
                <a href="#contact" className="rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-1 hover:border-violet-400/50 hover:bg-violet-400/10">İletişime Geç</a>
              </div>
            </div>
            <div className="relative hidden justify-center lg:flex" aria-hidden="true">
              <div className="orbit-shell">
                <div className="orbit orbit-one" /><div className="orbit orbit-two" />
                <div className="core"><CodeIcon className="h-16 w-16" /></div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-28 px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <div className="section-heading"><span>01 / ODAK ALANLARI</span><h2>Hakkımda & Yetenekler</h2></div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                ["01", "Web & Arayüz", "Erişilebilir, performanslı ve zarif kullanıcı deneyimleri.", "React / Next.js"],
                ["02", "Mobil & Masaüstü", "Platformlar arası uygulamalar ve native deneyimler.", "React Native / C#"],
                ["03", "Yapay Zekâ & Otomasyon", "Akıllı iş akışları ve veri odaklı ürünler.", "Python / LLM"],
              ].map(([num, title, text, stack]) => (
                <article key={title} className="glass-card group p-7">
                  <div className="mb-12 flex items-start justify-between"><span className="font-mono text-sm text-cyan-300">{num}</span><CodeIcon className="h-7 w-7 text-violet-300 transition group-hover:rotate-12 group-hover:text-cyan-300" /></div>
                  <h3 className="text-xl font-semibold text-white">{title}</h3><p className="mt-3 leading-7 text-slate-400">{text}</p>
                  <div className="mt-6 border-t border-white/10 pt-5 font-mono text-xs text-cyan-200">{stack}</div>
                </article>
              ))}
            </div>
            <div id="tech" className="mt-14 scroll-mt-28">
              <p className="mb-5 font-mono text-xs tracking-[.25em] text-slate-500">TEKNOLOJİ YEŞİLTASI</p>
              <div className="flex flex-wrap gap-3">
                {["TypeScript", "React", "Next.js", "Python", "C#", ".NET", "Docker", "PostgreSQL", "Redis", "Tailwind CSS"].map((tech) => (
                  <span key={tech} className="rounded-lg border border-white/10 bg-white/[.035] px-4 py-2.5 text-sm text-slate-300 transition hover:border-cyan-300/40 hover:text-cyan-200">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="scroll-mt-24 px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <div className="section-heading"><span>02 / SEÇİLMİŞ İŞLER</span><h2>Projeler</h2></div>
            <div className="mt-8 flex flex-wrap gap-2">
              {categories.map((item) => (
                <button key={item} onClick={() => setCategory(item)} className={`rounded-lg border px-4 py-2 text-sm transition ${category === item ? "border-cyan-300/50 bg-cyan-300/15 text-cyan-200" : "border-white/10 text-slate-400 hover:border-white/25 hover:text-white"}`}>{item}</button>
              ))}
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project, index) => (
                <article key={project.title} className="glass-card project-card group flex min-h-80 flex-col p-6">
                  <div className={`project-art project-art-${index % 3}`}><div className="project-line" /><span>{project.category}</span></div>
                  <h3 className="mt-5 text-xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-400">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{project.tech.map((tech) => <span key={tech} className="font-mono text-[11px] text-cyan-200/80">#{tech}</span>)}</div>
                  <button onClick={() => setSelectedProject(project)} className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-semibold text-white transition group-hover:text-cyan-300">Detaylar <ArrowIcon /></button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 px-6 py-24">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <div className="section-heading"><span>03 / İLETİŞİM</span><h2>Birlikte ne inşa edelim?</h2></div>
              <p className="mt-6 max-w-md leading-7 text-slate-400">Yeni bir fikir, teknik meydan okuma veya sadece merhaba demek için mesaj bırakabilirsin.</p>
              <a href="mailto:hello@devorbit.dev" className="mt-8 inline-block font-mono text-cyan-300">hello@devorbit.dev</a>
            </div>
            <form onSubmit={submitContact} className="glass-card p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm text-slate-300">Ad<input required name="name" className="mt-2 w-full rounded-lg border border-white/10 bg-[#050816]/70 px-4 py-3 outline-none transition focus:border-cyan-300/60" /></label>
                <label className="text-sm text-slate-300">E-posta<input required type="email" name="email" className="mt-2 w-full rounded-lg border border-white/10 bg-[#050816]/70 px-4 py-3 outline-none transition focus:border-cyan-300/60" /></label>
              </div>
              <label className="mt-5 block text-sm text-slate-300">Mesaj<textarea required name="message" rows={5} className="mt-2 w-full resize-none rounded-lg border border-white/10 bg-[#050816]/70 px-4 py-3 outline-none transition focus:border-cyan-300/60" /></label>
              <div className="mt-5 flex items-center justify-between gap-4">
                <span role="status" className="text-sm text-emerald-300">{sent ? "Mesajın yörüngeye ulaştı. Teşekkürler!" : ""}</span>
                <button type="submit" className="rounded-xl bg-violet-500 px-5 py-3 text-sm font-bold text-white shadow-[0_0_24px_rgba(139,92,246,.25)] transition hover:-translate-y-1 hover:bg-violet-400">Gönder</button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
          <p className="font-mono text-xs text-slate-500">© 2026 dev.orbit — Built beyond the atmosphere.</p>
          <div className="flex gap-3"><a href="#" aria-label="GitHub" className="footer-icon"><GithubIcon /></a><a href="#" aria-label="LinkedIn" className="footer-icon"><LinkedinIcon /></a></div>
        </div>
      </footer>

      {selectedProject && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#02040d]/85 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby="modal-title" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProject(null); }}>
          <div className="glass-card relative max-h-[90vh] w-full max-w-lg overflow-y-auto p-7">
            <button onClick={() => setSelectedProject(null)} className="absolute right-5 top-5 text-2xl text-slate-400 hover:text-white" aria-label="Kapat">×</button>
            <span className="font-mono text-xs text-cyan-300">{selectedProject.category} / PROJE DOSYASI</span>
            <h2 id="modal-title" className="mt-3 pr-8 text-3xl font-semibold text-white">{selectedProject.title}</h2>
            <p className="mt-5 leading-7 text-slate-400">{selectedProject.detail}</p>
            <div className="mt-6 flex flex-wrap gap-2">{selectedProject.tech.map((tech) => <span key={tech} className="rounded-md border border-cyan-300/20 bg-cyan-300/5 px-3 py-1.5 font-mono text-xs text-cyan-200">{tech}</span>)}</div>
          </div>
        </div>
      )}
    </div>
  );
}
