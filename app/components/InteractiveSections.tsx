"use client";

import { FormEvent, useState } from "react";

type Category = "Tümü" | "Frontend & UI" | "Backend & Veritabanı" | "Mobil & Masaüstü" | "AI & Otomasyon" | "Araçlar & DevOps";
type ProjectCategory = "Tümü" | "Web" | "Mobil" | "AI/Otomasyon";
type Skill = { name: string; category: Exclude<Category, "Tümü">; role: string; level: "Core" | "Production" | "Active"; project?: string };
type Project = { title: string; category: Exclude<ProjectCategory, "Tümü">; description: string; tech: string[]; detail: string; problem: string; solution: string };

const categories: Category[] = ["Tümü", "Frontend & UI", "Backend & Veritabanı", "Mobil & Masaüstü", "AI & Otomasyon", "Araçlar & DevOps"];
const skills: Skill[] = [
  { name: "Next.js", category: "Frontend & UI", role: "App Router, SSR/RSC ve tasarım sistemi", level: "Core", project: "Nexus Analytics" },
  { name: "React", category: "Frontend & UI", role: "Bileşen mimarisi ve erişilebilir kullanıcı akışları", level: "Core" },
  { name: "TypeScript", category: "Frontend & UI", role: "Tip güvenli ürün ve bileşen geliştirme", level: "Production" },
  { name: "PHP / MySQL", category: "Backend & Veritabanı", role: "Web servisleri, veri modelleri ve CRUD sistemleri", level: "Production" },
  { name: "SQL Server / SQLite", category: "Backend & Veritabanı", role: "İlişkisel veri tasarımı ve sorgu performansı", level: "Production" },
  { name: "C# / .NET", category: "Mobil & Masaüstü", role: "MAUI, WinForms ve WPF uygulama sistemleri", level: "Production", project: "Zenith Desktop" },
  { name: "Flutter", category: "Mobil & Masaüstü", role: "Platformlar arası mobil arayüz geliştirme", level: "Active" },
  { name: "n8n", category: "AI & Otomasyon", role: "Olay tabanlı iş akışları ve API otomasyonu", level: "Production" },
  { name: "Python / LLM", category: "AI & Otomasyon", role: "Belge işleme ve yapay zekâ destekli akışlar", level: "Active", project: "Neural Scout" },
  { name: "Docker", category: "Araçlar & DevOps", role: "Tekrarlanabilir ortam ve servis paketleme", level: "Production" },
];

const projects: Project[] = [
  { title: "Nexus Analytics", category: "Web", description: "Gerçek zamanlı verileri tek ekrandan izleyen ölçeklenebilir analiz panosu.", tech: ["Next.js", "TypeScript", "D3.js"], detail: "Nexus Analytics; çoklu veri kaynaklarını birleştirir, canlı dashboard'lar sunar ve rol tabanlı erişim kontrolüyle ekiplerin metrikleri güvenli biçimde paylaşmasına olanak tanır.", problem: "Dağınık kaynaklardan gelen metriklerin hızlı ve güvenilir okunması.", solution: "Tek dashboard, rol tabanlı erişim ve canlı veri katmanı." },
  { title: "Orbit Mobile", category: "Mobil", description: "Ekibin görevlerini hareket halindeyken yöneten mobil deneyim.", tech: ["React Native", "Expo", "Firebase"], detail: "React Native tabanlı Orbit Mobile, çevrimdışı görev senkronizasyonu, anlık bildirimler ve ekipler arası hızlı iş akışları sağlar.", problem: "Saha ekiplerinin görevlere çevrimdışı erişimi ve senkronizasyon ihtiyacı.", solution: "Çevrimdışı önbellek, anlık bildirim ve senkron görev akışı." },
  { title: "Neural Scout", category: "AI/Otomasyon", description: "Belgeleri sınıflandırıp özetleyen akıllı yapay zekâ asistanı.", tech: ["Python", "LLM", "FastAPI"], detail: "Neural Scout, kurumsal belgeleri indeksler, bağlama duyarlı özetler çıkarır ve güvenilir kaynak referanslarıyla yanıtlar üretir.", problem: "Kurumsal belgelerde bağlam bulmak ve özetlemek zaman alıyor.", solution: "Belge indeksleme, kaynaklı özet ve bağlama duyarlı LLM akışı." },
  { title: "Pulse Commerce", category: "Web", description: "Performans odaklı, yüksek dönüşümlü modern e-ticaret deneyimi.", tech: ["Next.js", "Stripe", "PostgreSQL"], detail: "Pulse Commerce; hızlı katalog deneyimi, güvenli ödeme akışı, envanter yönetimi ve kampanya araçlarını tek platformda birleştirir.", problem: "Yüksek ürün çeşitliliğinde yavaş katalog ve kesintili ödeme.", solution: "Önbelleklenen katalog, güvenli ödeme ve merkezi envanter." },
  { title: "Zenith Desktop", category: "Mobil", description: "Masaüstü ortamında üretkenliği artıran hafif otomasyon merkezi.", tech: ["C#", ".NET", "Electron"], detail: "Zenith Desktop, tekrarlayan masaüstü işlerini otomatikleştirir, uygulama kısayollarını yönetir ve sistem kullanımını raporlar.", problem: "Tekrarlayan masaüstü işlemlerinin ekipler arasında farklı yürütülmesi.", solution: "Yerel otomasyon merkezi, kısayollar ve kullanım raporları." },
  { title: "AutoPilot Flow", category: "AI/Otomasyon", description: "Tekrarlayan operasyonları görsel olarak yöneten otomasyon motoru.", tech: ["Python", "Docker", "Redis"], detail: "AutoPilot Flow, olay tabanlı tetikleyicilerle iş akışlarını görsel olarak tasarlamaya, sürümlemeye ve konteynerize etmeye olanak tanır.", problem: "Tekrarlayan operasyonların birden fazla araçta elle yürütülmesi.", solution: "Görsel tetikleyiciler, sürümlü akışlar ve konteyner tabanlı çalışma." },
];

type AboutCategory = "Tümü" | "Ürün & Arayüz" | "Masaüstü & Mobil" | "Web & Otomasyon";

export function AboutSection() {
  const [category, setCategory] = useState<AboutCategory>("Tümü");
  const items = [
    { category: "Ürün & Arayüz" as const, number: "01", title: "Ürün & Arayüz Mühendisliği", tech: "Next.js, React, TypeScript, Tailwind", text: "Arayüz mimarisi, tasarım sistemi ve performans odaklı web ürünleri.", example: "Erişilebilir bileşenler ve App Router odaklı ürün akışları." },
    { category: "Masaüstü & Mobil" as const, number: "02", title: "Masaüstü & Mobil Sistemler", tech: "C#, .NET MAUI, WinForms/WPF, Flutter, SQLite/SQL Server", text: "Platformlar arası deneyimler ve veri odaklı istemci uygulamaları.", example: "Yerel veri odaklı masaüstü ve mobil istemci sistemleri." },
    { category: "Web & Otomasyon" as const, number: "03", title: "Web & Otomasyon", tech: "PHP/MySQL, n8n, Docker, API entegrasyonları", text: "Entegrasyon katmanları, otomatik iş akışları ve operasyonel sistemler.", example: "API/n8n iş akışları ve konteynerize servisler." },
  ];
  const filters: AboutCategory[] = ["Tümü", "Ürün & Arayüz", "Masaüstü & Mobil", "Web & Otomasyon"];
  const visible = category === "Tümü" ? items : items.filter((item) => item.category === category);
  return (
    <section id="about" className="scroll-mt-28 px-6 py-24" aria-labelledby="about-title">
      <div className="mx-auto max-w-6xl">
        <div className="section-heading"><span>01 / MÜHENDİSLİK VİTRİNİ</span><h2 id="about-title">Hakkımda</h2></div>
        <div className="about-editorial mt-10">
          <div className="about-manifesto">
            <p className="about-kicker">ELIF AKAN / TÜRKİYE</p>
            <h3>Ürünleri yalnızca inşa etmiyorum; kullanımın merkezinde netlik ve sürdürülebilirlik oluşturuyorum.</h3>
            <p>Full-Stack & AI Workflow Geliştirici olarak; kullanıcı odaklı arayüzlerden masaüstü ve mobil sistemlere, yapay zekâ destekli iş akışlarından otomasyonlara kadar teknik bağlamı ürün değeriyle birleştiriyorum.</p>
            <p>Odak noktam; gereksiz karmaşıklığı azaltmak, sistemleri modüler tutmak ve teslim edilen çözümün gerçek kullanımda güvenilir kalmasını sağlamaktır.</p>
            <div className="metric-grid" aria-label="Öne çıkan odak alanları">
              <div data-tilt><span>01</span><strong>Full-Stack & Mobil</strong><small>Web, masaüstü ve mobil sistemler</small></div>
              <div data-tilt><span>02</span><strong>AI & n8n Otomasyon</strong><small>Akıllı iş akışları ve entegrasyonlar</small></div>
              <div data-tilt><span>03</span><strong>Üretim Odaklı Mimari</strong><small>Sürdürülebilir, bakımı kolay sistemler</small></div>
            </div>
          </div>
          <div>
            <div className="about-filter" aria-label="Odak alanı filtreleri">
              {filters.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
            </div>
            <div className="orbit-timeline" aria-live="polite">
              {visible.map((item) => (
                <article key={item.title} className="timeline-card" data-tilt tabIndex={0}>
                  <div className="timeline-node">{item.number}</div><div><h3>{item.title}</h3><p className="timeline-tech">{item.tech}</p><p>{item.text}</p><details><summary>Örnek yaklaşım</summary><p>{item.example}</p></details></div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SkillsSection() {
  const [category, setCategory] = useState<Category>("Tümü");
  const [openSkill, setOpenSkill] = useState<string | null>(null);
  const visible = category === "Tümü" ? skills : skills.filter((skill) => skill.category === category);

  return (
    <section id="tech" className="scroll-mt-28 px-6 py-24" aria-labelledby="skills-title">
      <div className="mx-auto max-w-6xl">
        <div className="section-heading"><span>02 / YETENEK MATRİSİ</span><h2 id="skills-title">Yetenekler</h2></div>
        <div className="skill-tabs mt-8" aria-label="Yetenek kategorileri">
          {categories.map((item) => (
            <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={category === item ? "active" : ""}>{item}</button>
          ))}
        </div>
        <div className="skill-grid mt-8">
          {visible.map((skill) => (
            <article key={skill.name} className="skill-card" data-tilt tabIndex={0}>
              <div className="skill-card-top"><h3>{skill.name}</h3><span>{skill.level}</span></div>
              <p>{skill.role}</p>
              {skill.project ? (
                <button type="button" className="skill-detail" aria-expanded={openSkill === skill.name} onClick={() => setOpenSkill(openSkill === skill.name ? null : skill.name)}>İlgili proje: {skill.project}</button>
              ) : (
                <button type="button" className="skill-detail" aria-expanded={openSkill === skill.name} onClick={() => setOpenSkill(openSkill === skill.name ? null : skill.name)}>Teknik detay</button>
              )}
              {openSkill === skill.name && <div className="skill-popover">{skill.project ? `${skill.project} örneğinde bu teknoloji ile birleştirilmiş bir uygulama yaklaşımı.` : `${skill.name} alanında ürün bağlamında kullanılabilir teknik yaklaşım.`}</div>}
            </article>
          ))}
        </div>
        <div className="discipline">
          <h3>Çalışma Disiplini</h3>
          <div className="discipline-grid">
            {[["Modüler Mimari", "Bağımsız parçalar, açık sınırlar ve uzun ömürlü bakım."], ["Ölçülebilir Performans", "Performansı varsayım değil, ölçüm ve kullanıcı deneyimiyle ele almak."], ["Otomatikleştirilmiş Teslimat", "Tekrarlanabilir kalite kontrolleri ve güvenilir yayın akışları."]].map(([title, text]) => (
              <article key={title}><span /> <div><h4>{title}</h4><p>{text}</p></div></article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProjectSection() {
  const [category, setCategory] = useState<ProjectCategory>("Tümü");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const categoriesList: ProjectCategory[] = ["Tümü", "Web", "Mobil", "AI/Otomasyon"];
  const filtered = category === "Tümü" ? projects : projects.filter((project) => project.category === category);

  return (
    <section id="projects" className="scroll-mt-24 px-6 py-24" aria-labelledby="projects-title">
      <div className="mx-auto max-w-6xl">
        <div className="section-heading"><span>03 / SEÇİLMİŞ İŞLER</span><h2 id="projects-title">Projeler</h2></div>
        <div className="mt-8 flex flex-wrap gap-2">
          {categoriesList.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`rounded-lg border px-4 py-2 text-sm transition ${category === item ? "border-cyan-300/50 bg-cyan-300/15 text-cyan-200" : "border-white/10 text-slate-400 hover:border-white/25 hover:text-white"}`}>{item}</button>)}
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => (
            <article key={project.title} className="glass-card project-card group flex min-h-80 flex-col p-6" data-tilt>
              <div className={`project-art project-art-${index % 3}`}><div className="project-line" /><span>{project.category}</span></div>
              <h3 className="mt-5 text-xl font-semibold text-white">{project.title}</h3><p className="mt-3 flex-1 text-sm leading-6 text-slate-400">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">{project.tech.map((tech) => <span key={tech} className="font-mono text-[11px] text-cyan-200/80">#{tech}</span>)}</div>
              <button type="button" onClick={() => setSelectedProject(project)} className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-semibold text-white transition group-hover:text-cyan-300">Detaylar <span aria-hidden="true">→</span></button>
            </article>
          ))}
        </div>
      </div>
      {selectedProject && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#02040d]/85 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby="modal-title" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProject(null); }}>
          <div className="glass-card relative max-h-[90vh] w-full max-w-lg overflow-y-auto p-7">
            <button type="button" onClick={() => setSelectedProject(null)} className="absolute right-5 top-5 text-2xl text-slate-400 hover:text-white" aria-label="Kapat">×</button>
            <span className="font-mono text-xs text-cyan-300">{selectedProject.category} / PROJE DOSYASI</span><h2 id="modal-title" className="mt-3 pr-8 text-3xl font-semibold text-white">{selectedProject.title}</h2>
            <p className="mt-5 leading-7 text-slate-400">{selectedProject.detail}</p>
            <div className="project-modal-grid"><div><span>Problem</span><p>{selectedProject.problem}</p></div><div><span>Çözüm özeti</span><p>{selectedProject.solution}</p></div></div>
            <div className="mt-6 flex flex-wrap gap-2">{selectedProject.tech.map((tech) => <span key={tech} className="rounded-md border border-cyan-300/20 bg-cyan-300/5 px-3 py-1.5 font-mono text-xs text-cyan-200">{tech}</span>)}</div>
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
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(`${label} panoya kopyalandı.`);
    } catch {
      setCopyStatus("Kopyalama başarısız oldu.");
    }
  }
  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSent(true);
  }
  return (
    <section id="contact" className="scroll-mt-24 px-6 py-24" aria-labelledby="contact-title">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div><div className="section-heading"><span>04 / İLETİŞİM</span><h2 id="contact-title">Birlikte ne inşa edelim?</h2></div><p className="mt-6 max-w-md leading-7 text-slate-400">Yeni bir fikir, teknik meydan okuma veya sadece merhaba demek için mesaj bırakabilirsin.</p><a href="mailto:hello@devorbit.dev" className="mt-8 inline-block font-mono text-cyan-300">hello@devorbit.dev</a>
          <div className="copy-actions"><button type="button" onClick={() => copyValue("hello@devorbit.dev", "E-posta")}>E-postayı kopyala</button><button type="button" onClick={() => copyValue(window.location.href, "Sayfa bağlantısı")}>Bağlantıyı kopyala</button></div><p role="status" className="copy-status">{copyStatus}</p>
        </div>
        <form onSubmit={submitContact} className="glass-card p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2"><label className="text-sm text-slate-300">Ad<input required name="name" className="mt-2 w-full rounded-lg border border-white/10 bg-[#050816]/70 px-4 py-3 outline-none transition focus:border-cyan-300/60" /></label><label className="text-sm text-slate-300">E-posta<input required type="email" name="email" className="mt-2 w-full rounded-lg border border-white/10 bg-[#050816]/70 px-4 py-3 outline-none transition focus:border-cyan-300/60" /></label></div>
          <label className="mt-5 block text-sm text-slate-300">Mesaj<textarea required name="message" rows={5} className="mt-2 w-full resize-none rounded-lg border border-white/10 bg-[#050816]/70 px-4 py-3 outline-none transition focus:border-cyan-300/60" /></label>
          <div className="mt-5 flex items-center justify-between gap-4"><span role="status" className="text-sm text-emerald-300">{sent ? "Mesajın yörüngeye ulaştı. Teşekkürler!" : ""}</span><button type="submit" className="rounded-xl bg-violet-500 px-5 py-3 text-sm font-bold text-white shadow-[0_0_24px_rgba(139,92,246,.25)] transition hover:-translate-y-1 hover:bg-violet-400">Gönder</button></div>
        </form>
      </div>
    </section>
  );
}
