"use client";

import { useState } from "react";

type Locale = "tr" | "en";

type Project = {
  title: string;
  tag: string;
  summary: string;
  bullets: string[];
  stack: string[];
};

type SectionContent = {
  nav: string[];
  availability: string;
  role: string;
  location: string;
  workMode: string;
  intro: string;
  heroTitle: string[];
  heroBody: string;
  cta: string;
  secondaryCta: string;
  stats: { value: string; label: string }[];
  aboutTitle: string;
  aboutBody: string[];
  skillTitle: string;
  skillIntro: string;
  skills: string[];
  workTitle: string;
  workIntro: string;
  projects: Project[];
  timelineTitle: string;
  timeline: { year: string; title: string; body: string }[];
  contactTitle: string;
  contactBody: string;
};

const content: Record<Locale, SectionContent> = {
  tr: {
    nav: ["Ana Sayfa", "Hakkımda", "Projeler", "İletişim"],
    availability: "Freelance ve tam zamanlı projelere açık",
    role: "Senior Software Developer",
    location: "Denizli, Türkiye",
    workMode: "Enterprise web, MES, ERP, CRM, desktop",
    intro: "Merhaba",
    heroTitle: ["Ben Mehmet Akif,", "sahada çalışan", "kurumsal yazılımlar geliştiriyorum."],
    heroBody:
      "Üretimden sevkiyata, saha ekiplerinden yönetime kadar farklı operasyon katmanlarını tek akışta buluşturan sistemler tasarlıyor ve geliştiriyorum. Odağım sadece çalışan yazılım değil, gerçekten kullanılan yazılım üretmek.",
    cta: "Benimle İletişime Geç",
    secondaryCta: "Projeleri İncele",
    stats: [
      { value: "15+", label: "yıllık yazılım tecrübesi" },
      { value: "8+", label: "öne çıkan kurumsal proje" },
      { value: "MES", label: "üretim odağında uzmanlık" },
    ],
    aboutTitle: "Hakkımda",
    aboutBody: [
      "Kurumsal ihtiyaçları sade ekranlara, izlenebilir süreçlere ve güvenilir veri akışına dönüştürmeyi seviyorum. Özellikle üretim, stok, kalite, satış ve saha operasyonlarının kesişimindeki problemler üzerinde çalışıyorum.",
      "ASP.NET ve C# tarafında yıllardır edindiğim tecrübeyi; SQL tabanlı veri modelleme, raporlama, operasyon takibi ve masaüstü uygulama geliştirme ile birleştiriyorum.",
    ],
    skillTitle: "Uzmanlık Alanları",
    skillIntro: "Geliştirdiğim sistemler teknik olduğu kadar operasyonel olarak da net olmalı.",
    skills: [
      "ASP.NET / C#",
      "MES ve üretim takibi",
      "ERP / CRM süreç tasarımı",
      "SQL Server ve raporlama",
      "Windows desktop uygulamaları",
      "Saha operasyon sistemleri",
    ],
    workTitle: "Seçili Projeler",
    workIntro: "Referans tasarımdaki gibi, öne çıkan işleri daha büyük bloklar halinde ve teknik vurgularla öne çıkarıyorum.",
    projects: [
      {
        title: "MES Projesi",
        tag: "Üretim Yürütme Sistemi",
        summary:
          "Üretim emirleri, iş istasyonları, kalite verileri ve operasyon statülerini tek merkezde toplayan üretim odaklı bir yönetim katmanı.",
        bullets: [
          "İş emri akışlarını ve anlık üretim görünürlüğünü aynı sistem içinde birleştirir.",
          "Hat, vardiya, operatör ve çıktı ilişkilerini raporlanabilir veri modeliyle ele alır.",
          "Darboğaz, gecikme ve verimlilik sinyallerini yönetim için görünür kılar.",
        ],
        stack: ["ASP.NET", "C#", "SQL Server", "Raporlama"],
      },
      {
        title: "Saha Yönetim Sistemi",
        tag: "Görev ve Ekip Koordinasyonu",
        summary:
          "Merkez ofis ile sahadaki ekipler arasında görev, teslim, durum ve geri bildirim akışını standardize eden operasyon yazılımı.",
        bullets: [
          "Saha ekiplerinin görev adımlarını daha izlenebilir hale getirir.",
          "Merkez tarafında anlık durum takibi ve ekip performans görünürlüğü sağlar.",
          "Dağınık iletişim yerine kurumsal hafızaya işleyen veri toplama modeli sunar.",
        ],
        stack: ["C#", "Operasyon Takibi", "Desktop", "Mobil/Saha Akışları"],
      },
      {
        title: "Dentaş CRP",
        tag: "CRM + ERP Operasyon Katmanı",
        summary:
          "Müşteri, üretim, sevkiyat, kalite kontrol ve yönetim süreçlerini ortak operasyon diliyle bir araya getiren kurumsal platform.",
        bullets: [
          "Departmanlar arası veri kopukluğunu azaltmak için ortak akış mantığı kurar.",
          "Tekrarlı veri girişini azaltır ve süreç görünürlüğünü artırır.",
          "Raporlama ve karar destek ekranlarıyla yönetim tarafını güçlendirir.",
        ],
        stack: ["ASP.NET", "ERP", "CRM", "Departman Entegrasyonu"],
      },
      {
        title: "Abalıoğlu Textile CRM",
        tag: "Satış ve Müşteri Hafızası",
        summary:
          "Ziyaret kayıtları, şikayet takibi, kredi onayları ve dinamik raporlama ile satış süreçlerine kurumsal hafıza kazandıran CRM çözümü.",
        bullets: [
          "Müşteri ziyaretlerini ve satış ekiplerinin temas geçmişini görünür kılar.",
          "Şikayet ve kredi süreçlerini dijital akışlara taşır.",
          "Karar destek için özelleştirilebilir rapor mantığı sunar.",
        ],
        stack: ["Web Uygulaması", "MsSQL", "Raporlama", "CRM"],
      },
    ],
    timelineTitle: "Kariyer Zaman Çizgisi",
    timeline: [
      {
        year: "Bugün",
        title: "Senior Software Developer · Dentaş Paper Industry Inc.",
        body: "Kurumsal web ve desktop çözümlerini üretim, kalite, sevkiyat ve yönetim süreçlerine göre şekillendirme.",
      },
      {
        year: "Son Yıllar",
        title: "MES ve saha sistemleri odağı",
        body: "Üretim sahasında görünürlük, görev standardizasyonu ve veri akışı odağında yeni operasyon ürünleri.",
      },
      {
        year: "2016 — 2018",
        title: "Dentaş CRP / Textile CRM",
        body: "CRM ve ERP mantığını operasyonel akışlarla birleştiren kurumsal projeler.",
      },
      {
        year: "2010 — 2014",
        title: "Fabric Production Tracking System",
        body: "Tekstil üretiminde süreç takibi ve saha odaklı ERP kullanımı.",
      },
    ],
    contactTitle: "İletişim",
    contactBody:
      "Yeni bir kurumsal ürün, iç operasyon platformu ya da üretim/saha sistemi üzerinde çalışıyorsanız, konuşalım.",
  },
  en: {
    nav: ["Home", "About", "Projects", "Contact"],
    availability: "Available for freelance and full-time work",
    role: "Senior Software Developer",
    location: "Denizli, Turkey",
    workMode: "Enterprise web, MES, ERP, CRM, desktop",
    intro: "Hey",
    heroTitle: ["I’m Mehmet Akif,", "building enterprise", "software that works in the field."],
    heroBody:
      "I design and build systems that connect production, shipment, field teams and management within a single operational flow. My focus is not just software that runs, but software that gets used.",
    cta: "Let’s Talk",
    secondaryCta: "View Projects",
    stats: [
      { value: "15+", label: "years of experience" },
      { value: "8+", label: "featured enterprise projects" },
      { value: "MES", label: "production systems focus" },
    ],
    aboutTitle: "About Me",
    aboutBody: [
      "I enjoy turning enterprise needs into simple screens, traceable workflows and reliable data movement. I work especially on the intersection of production, stock, quality, sales and field operations.",
      "My long-term ASP.NET and C# experience is backed by SQL-based data modeling, reporting, workflow design and Windows desktop application development.",
    ],
    skillTitle: "Expertise",
    skillIntro: "The systems I build should be technically solid and operationally clear.",
    skills: [
      "ASP.NET / C#",
      "MES and production tracking",
      "ERP / CRM workflow design",
      "SQL Server and reporting",
      "Windows desktop applications",
      "Field operation systems",
    ],
    workTitle: "Selected Projects",
    workIntro: "Following the reference style, featured work is presented in larger editorial blocks with technical emphasis.",
    projects: [
      {
        title: "MES Project",
        tag: "Manufacturing Execution System",
        summary:
          "A production-focused management layer that unifies work orders, stations, quality data and live operational states.",
        bullets: [
          "Brings work-order flow and live production visibility into a single system.",
          "Models line, shift, operator and output relationships in a report-friendly structure.",
          "Surfaces bottlenecks, delays and efficiency signals for management.",
        ],
        stack: ["ASP.NET", "C#", "SQL Server", "Reporting"],
      },
      {
        title: "Field Management System",
        tag: "Task and Team Coordination",
        summary:
          "An operational product that standardizes task, delivery, status and feedback loops between central teams and field staff.",
        bullets: [
          "Makes field-team task execution easier to monitor.",
          "Provides central visibility into live status and team performance.",
          "Replaces scattered communication with a more durable operational data model.",
        ],
        stack: ["C#", "Operations Tracking", "Desktop", "Field Flows"],
      },
      {
        title: "Dentaş CRP",
        tag: "CRM + ERP Operations Layer",
        summary:
          "A corporate platform that brings customer, production, shipment, quality control and management processes together with a shared operational language.",
        bullets: [
          "Reduces inter-department data fragmentation with a unified workflow model.",
          "Cuts repetitive data entry while increasing process visibility.",
          "Strengthens management through reporting and decision-support screens.",
        ],
        stack: ["ASP.NET", "ERP", "CRM", "Department Integration"],
      },
      {
        title: "Abalıoğlu Textile CRM",
        tag: "Sales and Customer Memory",
        summary:
          "A CRM solution for customer visit memory, complaint tracking, credit approvals and dynamic reporting.",
        bullets: [
          "Makes customer interactions and sales-team touchpoints visible.",
          "Moves complaint and credit workflows into digital processes.",
          "Adds customizable reporting for decision support.",
        ],
        stack: ["Web App", "MsSQL", "Reporting", "CRM"],
      },
    ],
    timelineTitle: "Career Timeline",
    timeline: [
      {
        year: "Today",
        title: "Senior Software Developer · Dentaş Paper Industry Inc.",
        body: "Building enterprise web and desktop systems around production, quality, shipment and management workflows.",
      },
      {
        year: "Recent Years",
        title: "Focus on MES and field systems",
        body: "Operational products centered on production visibility, task standardization and stronger data flow.",
      },
      {
        year: "2016 — 2018",
        title: "Dentaş CRP / Textile CRM",
        body: "Corporate systems combining CRM and ERP logic with practical operational flow.",
      },
      {
        year: "2010 — 2014",
        title: "Fabric Production Tracking System",
        body: "Process tracking and field-oriented ERP usage in textile production.",
      },
    ],
    contactTitle: "Contact",
    contactBody:
      "If you are building a new internal platform, operational product, or a production / field management system, let’s talk.",
  },
};

export default function Home() {
  const [locale, setLocale] = useState<Locale>("tr");
  const t = content[locale];

  return (
    <main className="portfolio-shell">
      <div className="portfolio-noise" />
      <div className="mx-auto max-w-[1400px] px-4 py-4 sm:px-6 lg:px-8">
        <header className="site-topbar fade-in">
          <a className="brand-mark" href="#home">
            <span className="brand-code">&lt;C/&gt;</span>
            <span>MehmetAkifHamarat</span>
          </a>

          <nav className="top-nav">
            <a href="#home">{t.nav[0]}</a>
            <a href="#about">{t.nav[1]}</a>
            <a href="#projects">{t.nav[2]}</a>
            <a href="#contact">{t.nav[3]}</a>
          </nav>

          <div className="locale-switch">
            {(["tr", "en"] as Locale[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLocale(lang)}
                className={locale === lang ? "active" : ""}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
        </header>

        <div className="content-grid">
          <aside className="profile-rail fade-in" data-delay="1">
            <div className="profile-card">
              <div className="profile-photo-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/profile-photo.jpg"
                  alt="Mehmet Akif Hamarat"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="space-y-3">
                <div>
                  <p className="section-eyebrow">{t.role}</p>
                  <h1 className="profile-name">Mehmet Akif Hamarat</h1>
                </div>
                <p className="profile-meta">{t.availability}</p>
              </div>

              <div className="profile-facts">
                <div>
                  <span>{locale === "tr" ? "E-posta" : "Email"}</span>
                  <strong>akifhamarat@gmail.com</strong>
                </div>
                <div>
                  <span>{locale === "tr" ? "Konum" : "Location"}</span>
                  <strong>{t.location}</strong>
                </div>
                <div>
                  <span>{locale === "tr" ? "Odak" : "Focus"}</span>
                  <strong>{t.workMode}</strong>
                </div>
              </div>

              <div className="profile-links">
                <a href="https://www.linkedin.com/in/akif-hamarat/" target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a href="http://akifhamarat.com/" target="_blank" rel="noreferrer">
                  Website
                </a>
                <a href="https://akeawoodworking.wordpress.com/" target="_blank" rel="noreferrer">
                  Blog
                </a>
              </div>
            </div>
          </aside>

          <section className="main-flow">
            <section id="home" className="hero-block fade-in" data-delay="1">
              <p className="hero-intro">{t.intro}</p>
              <div className="hero-title">
                {t.heroTitle.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </div>
              <p className="hero-copy">{t.heroBody}</p>
              <div className="hero-actions">
                <a className="primary-link" href="#contact">
                  {t.cta}
                </a>
                <a className="secondary-link" href="#projects">
                  {t.secondaryCta}
                </a>
              </div>
            </section>

            <section className="stats-grid fade-in" data-delay="2">
              {t.stats.map((item) => (
                <article key={item.label} className="metric-card">
                  <p className="metric-value">{item.value}</p>
                  <p className="metric-label">{item.label}</p>
                </article>
              ))}
            </section>

            <section id="about" className="content-section fade-in" data-delay="2">
              <div className="section-head">
                <p className="section-kicker">01</p>
                <h2>{t.aboutTitle}</h2>
              </div>
              <div className="reading-block">
                {t.aboutBody.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section className="content-section fade-in" data-delay="2">
              <div className="section-head">
                <p className="section-kicker">02</p>
                <h2>{t.skillTitle}</h2>
              </div>
              <p className="section-intro">{t.skillIntro}</p>
              <div className="skill-cloud">
                {t.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </section>

            <section id="projects" className="content-section fade-in" data-delay="3">
              <div className="section-head">
                <p className="section-kicker">03</p>
                <h2>{t.workTitle}</h2>
              </div>
              <p className="section-intro">{t.workIntro}</p>
              <div className="project-stack">
                {t.projects.map((project, index) => (
                  <article key={project.title} className="project-card">
                    <div className="project-topline">
                      <span>{project.tag}</span>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p className="project-summary">{project.summary}</p>
                    <div className="project-bullets">
                      {project.bullets.map((bullet) => (
                        <p key={bullet}>{bullet}</p>
                      ))}
                    </div>
                    <div className="tech-tags">
                      {project.stack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="content-section fade-in" data-delay="3">
              <div className="section-head">
                <p className="section-kicker">04</p>
                <h2>{t.timelineTitle}</h2>
              </div>
              <div className="timeline-list">
                {t.timeline.map((item) => (
                  <article key={item.title} className="timeline-item">
                    <p className="timeline-year">{item.year}</p>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section id="contact" className="contact-band fade-in" data-delay="3">
              <p className="section-kicker">05</p>
              <h2>{t.contactTitle}</h2>
              <p>{t.contactBody}</p>
              <a href="mailto:akifhamarat@gmail.com" className="primary-link">
                akifhamarat@gmail.com
              </a>
            </section>
          </section>
        </div>
      </div>
    </main>
  );
}
