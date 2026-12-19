"use client";

import { FormEvent, useState } from "react";

type SkillCategory = "Tümü" | "Frontend" | "Backend & DB" | "Mobil & Masaüstü" | "AI & n8n";
type ProjectCategory = "Tümü" | "Web" | "Mobil" | "AI/Otomasyon";
type Skill = { name: string; category: Exclude<SkillCategory, "Tümü">; role: string; detail: string; x: number; y: number; size: "sm" | "md" | "lg" };
type Project = { title: string; category: Exclude<ProjectCategory, "Tümü">; summary: string; tech: string[]; detail: string; problem: string; solution: string };

const skills: Skill[] = [
  { name: "Next.js", category: "Frontend", role: "App Router & ürün arayüzleri", detail: "Next.js ile sunucu/bileşen mimarisi, App Router akışları ve performans odaklı arayüzler.", x: 45, y: 42, size: "lg" },
  { name: "React", category: "Frontend", role: "Erişilebilir bileşenler", detail: "Erişilebilir, yeniden kullanılabilir bileşenler ve etkileşimli kullanıcı akışları.", x: 20, y: 25, size: "md" },
  { name: "TypeScript", category: "Frontend", role: "Tip güvenli geliştirme", detail: "Ölçeklenebilir ürünlerde tip güvenli veri ve bileşen modelleri.", x: 66, y: 22, size: "md" },
  { name: "Tailwind CSS", category: "Frontend", role: "Tasarım sistemi", detail: "Responsive, tutarlı ve bakımı kolay arayüz katmanları.", x: 23, y: 72, size: "sm" },
  { name: "PHP / MySQL", category: "Backend & DB", role: "Web servisleri & veri", detail: "PHP tabanlı servisler, MySQL veri modelleri ve CRUD sistemleri.", x: 78, y: 68, size: "md" },
  { name: "SQL Server / SQLite", category: "Backend & DB", role: "İlişkisel veri", detail: "İlişkisel veri tasarımı, sorgular ve uygulama veri katmanları.", x: 88, y: 43, size: "sm" },
  { name: "C# / .NET", category: "Mobil & Masaüstü", role: "Masaüstü uygulamalar", detail: "MAUI, WinForms ve WPF tabanlı uygulama geliştirme.", x: 54, y: 78, size: "md" },
  { name: "Flutter", category: "Mobil & Masaüstü", role: "Çapraz platform mobil", detail: "Tek kod tabanı ile mobil arayüz ve uygulama akışları.", x: 8, y: 48, size: "md" },
  { name: "n8n", category: "AI & n8n", role: "İş akışı otomasyonu", detail: "API entegrasyonları ve olay tabanlı otomasyon iş akışları.", x: 92, y: 18, size: "md" },
  { name: "Python / LLM", category: "AI & n8n", role: "Yapay zekâ iş akışları", detail: "Belge işleme ve yapay zekâ destekli operasyon akışları.", x: 68, y: 88, size: "md" },
  { name: "Docker", category: "AI & n8n", role: "Otomasyon ortamları", detail: "Tekrarlanabilir otomasyon servisleri ve konteyner ortamları.", x: 82, y: 84, size: "sm" },
];

const skillEdges = [
  ["Next.js", "TypeScript"], ["Next.js", "React"], ["Next.js", "Tailwind CSS"],
  ["React", "TypeScript"], ["TypeScript", "Tailwind CSS"], ["PHP / MySQL", "SQL Server / SQLite"],
  ["Flutter", "C# / .NET"], ["C# / .NET", "PHP / MySQL"], ["n8n", "Docker"],
  ["n8n", "Python / LLM"], ["Python / LLM", "SQL Server / SQLite"],
] as const;

const projects: Project[] = [
  { title: "Nexus Analytics", category: "Web", summary: "Gerçek zamanlı veri için sade bir analiz panosu.", tech: ["Next.js", "TypeScript", "D3.js"], detail: "Çoklu veri kaynaklarını tek bir canlı dashboard üzerinde birleştirir.", problem: "Dağınık verilerin hızlı okunması.", solution: "Tek panel, canlı veri ve rol tabanlı erişim." },
  { title: "Orbit Mobile", category: "Mobil", summary: "Saha ekipleri için çevrimdışı görev deneyimi.", tech: ["React Native", "Expo", "Firebase"], detail: "Görevleri çevrimdışı yönetip bağlantı geldiğinde senkronlar.", problem: "Saha ekiplerinde kesintili bağlantı.", solution: "Çevrimdışı önbellek ve otomatik senkronizasyon." },
  { title: "Neural Scout", category: "AI/Otomasyon", summary: "Belgeleri sınıflandıran yapay zekâ asistanı.", tech: ["Python", "LLM", "FastAPI"], detail: "Kurumsal belgeleri indeksler ve bağlama duyarlı özetler.", problem: "Belge içeriğinde bağlamı bulmak.", solution: "İndeksleme ve kaynaklı özet akışı." },
  { title: "Pulse Commerce", category: "Web", summary: "Performans odaklı e-ticaret deneyimi.", tech: ["Next.js", "Stripe", "PostgreSQL"], detail: "Hızlı katalog, güvenli ödeme ve merkezi envanter.", problem: "Yavaş katalog ve kesintili ödeme.", solution: "Önbelleklenen katalog ve güvenli ödeme akışı." },
  { title: "Zenith Desktop", category: "Mobil", summary: "Masaüstü işler için hafif otomasyon merkezi.", tech: ["C#", ".NET", "Electron"], detail: "Tekrarlayan masaüstü işlerini kısayollarla otomatikleştirir.", problem: "Tekrarlayan işlemlerin farklı yürütülmesi.", solution: "Merkezî otomasyon ve kullanım raporu." },
  { title: "AutoPilot Flow", category: "AI/Otomasyon", summary: "Olay tabanlı operasyon otomasyonu.", tech: ["Python", "Docker", "Redis"], detail: "İş akışlarını görsel tetikleyicilerle sürümleyip çalıştırır.", problem: "Birden fazla araçta elle operasyon.", solution: "Sürümlü, konteyner tabanlı akış motoru." },
];

export function AboutSection() {
  const [active, setActive] = useState("Tümü");
  const focusItems = [
    { category: "Ürün & Arayüz", title: "Ürün & Arayüz", detail: "Next.js, React, TypeScript" },
    { category: "Masaüstü & Mobil", title: "Masaüstü & Mobil", detail: "C#, .NET MAUI, Flutter" },
    { category: "Web & Otomasyon", title: "Web & Otomasyon", detail: "PHP/MySQL, n8n, Docker" },
  ];
  const filters = ["Tümü", "Ürün & Arayüz", "Masaüstü & Mobil", "Web & Otomasyon"];
  const visible = active === "Tümü" ? focusItems : focusItems.filter((item) => item.category === active);
  return (
    <section id="about" className="section-shell scroll-mt-28" aria-labelledby="about-title">
      <div className="mx-auto max-w-6xl">
        <div className="section-heading"><h2 id="about-title">Hakkımda</h2><p>Elif Akan; kullanıcı odaklı arayüzler, masaüstü ve mobil uygulamalar ile yapay zekâ destekli otomasyon sistemleri geliştirir.</p></div>
        <div className="about-premium mt-12">
          <div className="about-summary"><span>Elif Akan</span><h3>Full-Stack & AI Workflow Geliştirici</h3><p>Bilgisayar Programcılığı mezunu ve Tıbbi Dokümantasyon & Sekreterlik öğrencisi. Ürünlerin açık, güvenilir ve üretime hazır olmasına odaklanır.</p></div>
          <div>
            <div className="about-filter" aria-label="Odak alanları">
              {filters.map((item) => <button key={item} type="button" aria-pressed={active === item} onClick={() => setActive(item)}>{item}</button>)}
            </div>
            <div className="focus-list" aria-live="polite">
              {visible.map((item) => <article key={item.title} tabIndex={0} data-tilt><h4>{item.title}</h4><p>{item.detail}</p></article>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SkillsSection() {
  const [category, setCategory] = useState<SkillCategory>("Tümü");
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [pinnedSkill, setPinnedSkill] = useState<string | null>(null);
  const categories: SkillCategory[] = ["Tümü", "Frontend", "Backend & DB", "Mobil & Masaüstü", "AI & n8n"];
  const activeSkill = hoveredSkill ?? pinnedSkill;
  const selected = activeSkill ? skills.find((skill) => skill.name === activeSkill) : null;
  const connectedNames: Set<string> | null = selected
    ? new Set<string>(skillEdges.filter(([a, b]) => a === selected.name || b === selected.name).flatMap(([a, b]) => [a, b]))
    : null;

  function selectCategory(item: SkillCategory) {
    setCategory(item);
    setHoveredSkill(null);
    setPinnedSkill(null);
  }

  return (
    <section id="tech" className="section-shell scroll-mt-28" aria-labelledby="skills-title">
      <div className="mx-auto max-w-6xl">
        <div className="section-heading"><h2 id="skills-title">Yetenekler</h2><p>Ürün geliştirme odağındaki teknolojiler.</p></div>
        <div className="skill-tabs mt-8" aria-label="Yetenek kategorileri">
          {categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => selectCategory(item)} className={category === item ? "active" : ""}>{item}</button>)}
        </div>
        <div className="constellation-wrap mt-8">
          <div className="constellation-stage">
            <svg className="constellation-lines" viewBox="0 0 1000 520" preserveAspectRatio="none" aria-hidden="true">
              {skillEdges.map(([from, to]) => {
                const a = skills.find((skill) => skill.name === from);
                const b = skills.find((skill) => skill.name === to);
                if (!a || !b) return null;
                const highlighted = activeSkill === from || activeSkill === to;
                return <line key={`${from}-${to}`} x1={a.x * 10} y1={a.y * 5.2} x2={b.x * 10} y2={b.y * 5.2} className={highlighted ? "active" : ""} />;
              })}
            </svg>
            {skills.map((skill) => {
              const inCategory = category === "Tümü" || skill.category === category;
              const inNetwork = !selected || connectedNames?.has(skill.name);
              return (
                <button
                  key={skill.name}
                  type="button"
                  className={`constellation-node node-${skill.size} ${inCategory ? "in-category" : "out-of-category"} ${activeSkill === skill.name ? "selected" : ""} ${selected && inNetwork ? "connected" : ""}`}
                  style={{ left: `${skill.x}%`, top: `${skill.y}%` }}
                  aria-pressed={pinnedSkill === skill.name}
                  aria-label={`${skill.name}: ${skill.role}`}
                  onMouseEnter={() => setHoveredSkill(skill.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  onFocus={() => setHoveredSkill(skill.name)}
                  onBlur={() => setHoveredSkill(null)}
                  onClick={() => setPinnedSkill(pinnedSkill === skill.name ? null : skill.name)}
                >
                  <span>{skill.name}</span>
                </button>
              );
            })}
          </div>
          {selected && (
            <aside className="constellation-panel" aria-live="polite">
              <span>{selected.category}</span><strong>{selected.name}</strong><p>{selected.role}</p>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}

export function ProjectSection() {
  const [category, setCategory] = useState<ProjectCategory>("Tümü");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const categories: ProjectCategory[] = ["Tümü", "Web", "Mobil", "AI/Otomasyon"];
  const filtered = category === "Tümü" ? projects : projects.filter((project) => project.category === category);
  return (
    <section id="projects" className="section-shell scroll-mt-24" aria-labelledby="projects-title">
      <div className="mx-auto max-w-6xl">
        <div className="section-heading"><h2 id="projects-title">Projeler</h2><p>Ürün odaklı seçilmiş çalışmalar.</p></div>
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`filter-button ${category === item ? "active" : ""}`}>{item}</button>)}
        </div>
        <div className="project-grid mt-8">
          {filtered.map((project, index) => (
            <article key={project.title} className="project-card" data-tilt>
              <div className={`project-visual project-visual-${index % 3}`} aria-hidden="true"><span /></div>
              <div className="project-copy"><h3>{project.title}</h3><p>{project.summary}</p><div>{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div><button type="button" onClick={() => setSelectedProject(project)}>Detaylar</button></div>
            </article>
          ))}
        </div>
      </div>
      {selectedProject && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProject(null); }}>
          <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button type="button" className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Kapat">×</button>
            <h2 id="modal-title">{selectedProject.title}</h2><p>{selectedProject.detail}</p>
            <div className="modal-grid"><div><span>Problem</span><p>{selectedProject.problem}</p></div><div><span>Çözüm</span><p>{selectedProject.solution}</p></div></div>
            <div className="modal-tech">{selectedProject.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
          </div>
        </div>
      )}
    </section>
  );
}

export function ContactSection() {
  const [sent, setSent] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  async function copyValue(value: string, label: string) {
    try { await navigator.clipboard.writeText(value); setCopyStatus(`${label} kopyalandı.`); } catch { setCopyStatus("Kopyalama başarısız."); }
  }
  function submitContact(event: FormEvent<HTMLFormElement>) { event.preventDefault(); event.currentTarget.reset(); setSent(true); }
  return (
    <section id="contact" className="section-shell scroll-mt-24" aria-labelledby="contact-title">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div><div className="section-heading"><h2 id="contact-title">İletişim</h2><p>Bir proje veya iş birliği için yazın.</p></div><a className="contact-email" href="mailto:hello@devorbit.dev">hello@devorbit.dev</a><div className="copy-actions"><button type="button" onClick={() => copyValue("hello@devorbit.dev", "E-posta")}>E-postayı kopyala</button><button type="button" onClick={() => copyValue(window.location.href, "Bağlantı")}>Bağlantıyı kopyala</button></div><p role="status" className="copy-status">{copyStatus}</p></div>
        <form onSubmit={submitContact} className="contact-form">
          <div className="grid gap-5 sm:grid-cols-2"><label>Ad<input required name="name" /></label><label>E-posta<input required type="email" name="email" /></label></div><label className="mt-5 block">Mesaj<textarea required name="message" rows={4} /></label>
          <div className="mt-5 flex items-center justify-between gap-4"><span role="status">{sent ? "Mesaj gönderildi." : ""}</span><button type="submit">Gönder</button></div>
        </form>
      </div>
    </section>
  );
}
