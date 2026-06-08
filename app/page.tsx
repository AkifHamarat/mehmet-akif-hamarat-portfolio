"use client";

import Image from "next/image";
import { useState } from "react";

type Locale = "tr" | "en";

type Project = {
  title: string;
  stack: string;
  summary: string;
  details: string[];
};

type TimelineItem = {
  period: string;
  title: string;
  body: string;
};

type Content = {
  langLabel: string;
  switchLabel: {
    tr: string;
    en: string;
  };
  eyebrow: string;
  role: string;
  heroTitle: string;
  heroBody: string;
  snapshotTitle: string;
  snapshotBody: string;
  highlights: string[];
  metrics: { value: string; label: string }[];
  approachTitle: string;
  approachBody: string;
  quoteLabel: string;
  projectsTitle: string;
  projectsBody: string;
  timelineTitle: string;
  profileTitle: string;
  locationLabel: string;
  locationValue: string;
  educationLabel: string;
  educationValue: string;
  educationYears: string;
  languageLabel: string;
  languageValue: string;
  languageLevel: string;
  links: { label: string; href: string }[];
  projects: Project[];
  timeline: TimelineItem[];
};

const contentByLocale: Record<Locale, Content> = {
  tr: {
    langLabel: "Dil",
    switchLabel: {
      tr: "Türkçe",
      en: "English",
    },
    eyebrow: "Mehmet Akif Hamarat",
    role: "Senior Software Developer",
    heroTitle:
      "Kurumsal yazılımı, sahada gerçekten işleyen sistemlere dönüştüren geliştirici.",
    heroBody:
      "Denizli merkezli Senior Software Developer. ASP.NET, C#, masaüstü uygulamalar, ERP, CRM ve üretim odaklı platformlar ile üretimden sevkiyata uzanan iş akışlarını sade, ölçülebilir ve sürdürülebilir hale getiriyor.",
    snapshotTitle: "Snapshot",
    snapshotBody:
      "Enterprise web, MES, ERP, CRM ve Windows uygulamaları ile operasyonel akışları görünür kılan çözümler.",
    highlights: [
      "Enterprise web uygulamaları",
      "MES, ERP ve CRM mimarileri",
      "ASP.NET ve C# uzmanlığı",
      "Windows desktop ve saha operasyonları",
    ],
    metrics: [
      { value: "15+", label: "yıl yazılım tecrübesi" },
      { value: "8+", label: "öne çıkan kurumsal proje" },
      { value: "2018", label: "Vaybe Proje Yarışması katılımı" },
    ],
    approachTitle:
      "Kod yazmaktan daha fazlası: süreç kurmak, görünürlük sağlamak, zaman kaybını azaltmak.",
    approachBody:
      "Bu portfolyo, yalnızca teknoloji listesi sunmuyor. Mehmet Akif Hamarat’ın farklı departmanları tek akışta buluşturan, üretim sahasını veriyle görünür kılan ve yönetim kararlarını hızlandıran yazılımlar üretme yaklaşımını öne çıkarıyor.",
    quoteLabel: "LinkedIn tavsiye özeti",
    projectsTitle:
      "MES, CRM, ERP ve saha operasyonlarının merkezindeki ürünler",
    projectsBody:
      "Aşağıdaki proje kartları, herkese açık profil bilgileri ve eklediğiniz proje başlıkları temel alınarak daha teknik bir anlatımla yeniden kurgulandı.",
    timelineTitle: "Kariyer Zaman Çizgisi",
    profileTitle: "Profil",
    locationLabel: "Konum",
    locationValue: "Merkezefendi, Denizli",
    educationLabel: "Eğitim",
    educationValue: "Pamukkale Üniversitesi",
    educationYears: "2003 - 2009",
    languageLabel: "Dil",
    languageValue: "İngilizce",
    languageLevel: "Profesyonel çalışma yetkinliği",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/akif-hamarat/" },
      { label: "Kişisel Site", href: "http://akifhamarat.com/" },
      { label: "Blog", href: "https://akeawoodworking.wordpress.com/" },
    ],
    projects: [
      {
        title: "MES Projesi",
        stack: "ASP.NET, SQL Server, üretim verisi, gerçek zamanlı izleme",
        summary:
          "Üretim emirlerini, operasyon adımlarını, iş istasyonu akışlarını ve kalite verilerini tek merkezde toplayan bir Manufacturing Execution System yaklaşımı.",
        details: [
          "Üretim akışlarında anlık statü görünürlüğü ve iş emri takibi sağlamak üzere tasarlandı.",
          "Operatör, hat, vardiya ve çıktı ilişkilerini raporlamaya uygun veri modeliyle ele alıyor.",
          "Yönetime gecikme, darboğaz ve verimlilik sinyallerini daha erken gösterecek ekran mantığı üzerine kuruldu.",
        ],
      },
      {
        title: "Saha Yönetim Sistemi",
        stack: "C#, mobil/saha akışları, görev takibi, veri toplama",
        summary:
          "Merkez ile saha ekipleri arasındaki görev, durum, teslim ve geri bildirim döngüsünü standardize eden operasyon yazılımı.",
        details: [
          "Sahadaki ekiplerin iş emri, teslimat veya kontrol adımlarını daha izlenebilir hale getirmeyi hedefliyor.",
          "Görev durumu, ekip performansı ve anlık güncellemeleri merkezden izlenebilir kılan bir iş modeli sunuyor.",
          "Dağınık iletişimi azaltıp standardize veri toplama mantığıyla kurumsal hafızayı güçlendiriyor.",
        ],
      },
      {
        title: "Dentaş CRP",
        stack: "ASP.NET, CRM, ERP, raporlama, departman entegrasyonu",
        summary:
          "Müşteri, üretim, sevkiyat, kalite kontrol ve yönetimi ortak bir operasyon ekranında buluşturan platform.",
        details: [
          "Siparişten satışa kadar uzanan iş akışında farklı departmanları aynı süreç haritasında topluyor.",
          "Dinamik raporlar, operasyon görünürlüğünü üst yönetim için daha okunabilir hale getiriyor.",
          "CRM ve ERP mantığını tek ürün deneyiminde birleştirerek tekrar eden veri girişini azaltıyor.",
        ],
      },
      {
        title: "Abalıoğlu Textile CRM",
        stack: "Web uygulaması, MsSQL, satış süreçleri, raporlama",
        summary:
          "Satış ekipleri için ziyaret hafızası, şikayet takibi ve daha hızlı kredi süreçleri üreten web tabanlı CRM.",
        details: [
          "Müşteri ziyaret kayıtları ile kurumsal hafıza oluşturuyor.",
          "Şikayet yönetimi ve kredi onay süreçlerini dijital akışa taşıyor.",
          "Dinamik raporlama ile karar destek tarafını güçlendiriyor.",
        ],
      },
      {
        title: "Stock Management Software",
        stack: "C#, desktop, el terminali, barkod entegrasyonu",
        summary:
          "El terminali kullanan stok ve sevkiyat ekipleri için barkod, takip ve saha operasyonu yazılımı.",
        details: [
          "Depo ve sevkiyat akışını saha cihazlarıyla daha hızlı çalışacak şekilde ele alıyor.",
          "Barkod ve stok hareketlerinin doğruluğunu artırmaya odaklanıyor.",
          "Operasyon ekibinin manuel iş yükünü azaltan bir masaüstü çözüm olarak konumlanıyor.",
        ],
      },
      {
        title: "Online E-Ruhsat Takip Sistemi",
        stack: "Kamu süreçleri, web tabanlı platform, çok paydaşlı akış",
        summary:
          "Belediye, yapı denetim firması ve vatandaş arasında ruhsat durumunu şeffaflaştıran takip sistemi.",
        details: [
          "Birden çok paydaşın aynı dosya durumu üzerinde görünürlük kazanmasını sağlıyor.",
          "Bekleyen adımların dijital olarak izlenmesiyle süreç iletişimini kolaylaştırıyor.",
          "Kamu tarafında daha düzenli belge ve süreç takibi için temel bir dijital omurga sunuyor.",
        ],
      },
    ],
    timeline: [
      {
        period: "Bugün",
        title: "Senior Software Developer, Dentaş Paper Industry Inc.",
        body:
          "Kurumsal web ve Windows uygulamalarını üretim, sevkiyat, kalite ve yönetim akışlarına göre şekillendiren geliştirme çalışmaları.",
      },
      {
        period: "Son Yıllar",
        title: "MES ve Saha Yönetim Odaklı Genişleme",
        body:
          "Üretim sahası görünürlüğü, görev akışı standardizasyonu ve merkez-saha veri akışını birleştiren uygulama kurguları.",
      },
      {
        period: "2018",
        title: "Abalıoğlu Textile CRM",
        body:
          "Pazarlama ziyaretleri, şikayet yönetimi, kredi limit onayları ve dinamik raporlama ile kurumsal hafızayı güçlendiren CRM uygulaması.",
      },
      {
        period: "2016 - 2018",
        title: "Dentaş CRP",
        body:
          "Siparişten satışa kadar farklı departmanları birleştiren, CRM ve ERP özellikleri taşıyan web tabanlı operasyon platformu.",
      },
      {
        period: "2010 - 2014",
        title: "Fabric Production Tracking System",
        body:
          "Tekstil üretimi için sahada kullanılan ERP yazılımı; süreç takibi, operasyon görünürlüğü ve süreklilik odaklı.",
      },
    ],
  },
  en: {
    langLabel: "Language",
    switchLabel: {
      tr: "Türkçe",
      en: "English",
    },
    eyebrow: "Mehmet Akif Hamarat",
    role: "Senior Software Developer",
    heroTitle:
      "A developer who turns enterprise software into systems that truly work in the field.",
    heroBody:
      "Senior Software Developer based in Denizli. Builds measurable and sustainable workflows across production, shipment and operational teams with ASP.NET, C#, desktop applications, ERP, CRM and production-driven platforms.",
    snapshotTitle: "Snapshot",
    snapshotBody:
      "Solutions that make operational workflows visible through enterprise web, MES, ERP, CRM and Windows applications.",
    highlights: [
      "Enterprise web applications",
      "MES, ERP and CRM architectures",
      "Deep ASP.NET and C# expertise",
      "Desktop and field operation systems",
    ],
    metrics: [
      { value: "15+", label: "years of software experience" },
      { value: "8+", label: "featured enterprise projects" },
      { value: "2018", label: "Vaybe Project Competition entry" },
    ],
    approachTitle:
      "More than writing code: building process clarity, visibility and speed.",
    approachBody:
      "This portfolio is not just a technology list. It highlights Mehmet Akif Hamarat’s ability to connect departments in a single operational flow, make production data visible and accelerate decision making with practical software systems.",
    quoteLabel: "LinkedIn recommendation summary",
    projectsTitle:
      "Products at the center of MES, CRM, ERP and field operations",
    projectsBody:
      "The project cards below were reframed with a more technical narrative, based on public profile information and the additional project names you requested.",
    timelineTitle: "Career Timeline",
    profileTitle: "Profile",
    locationLabel: "Location",
    locationValue: "Merkezefendi, Denizli",
    educationLabel: "Education",
    educationValue: "Pamukkale University",
    educationYears: "2003 - 2009",
    languageLabel: "Language",
    languageValue: "English",
    languageLevel: "Professional working proficiency",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/akif-hamarat/" },
      { label: "Personal Site", href: "http://akifhamarat.com/" },
      { label: "Blog", href: "https://akeawoodworking.wordpress.com/" },
    ],
    projects: [
      {
        title: "MES Project",
        stack: "ASP.NET, SQL Server, production data, real-time tracking",
        summary:
          "A Manufacturing Execution System approach that brings production orders, operational steps, workstation flow and quality data into a single operational layer.",
        details: [
          "Designed to provide live production visibility and work order tracking.",
          "Treats operator, line, shift and output relationships with a reporting-friendly data model.",
          "Built around dashboards that surface delays, bottlenecks and efficiency signals early.",
        ],
      },
      {
        title: "Field Management System",
        stack: "C#, field workflows, task tracking, operational data capture",
        summary:
          "An operational system that standardizes the task, status, delivery and feedback loop between central teams and field staff.",
        details: [
          "Makes field tasks, delivery steps and checkpoints more trackable.",
          "Supports a central view over task status, team performance and live updates.",
          "Strengthens institutional memory by replacing scattered communication with structured data capture.",
        ],
      },
      {
        title: "Dentaş CRP",
        stack: "ASP.NET, CRM, ERP, reporting, department integration",
        summary:
          "A shared operational platform that connects customer, production, shipment, quality control and management workflows.",
        details: [
          "Unifies multiple departments from order intake to sales in a single flow.",
          "Improves management visibility through dynamic reporting.",
          "Reduces duplicated data entry by combining CRM and ERP thinking in one product.",
        ],
      },
      {
        title: "Abalıoğlu Textile CRM",
        stack: "Web application, MsSQL, sales processes, reporting",
        summary:
          "A web-based CRM designed for visit memory, complaint tracking and faster credit approval processes.",
        details: [
          "Creates institutional memory through customer visit records.",
          "Digitizes complaint handling and credit approval workflows.",
          "Strengthens decision support with dynamic reporting.",
        ],
      },
      {
        title: "Stock Management Software",
        stack: "C#, desktop, handheld terminal, barcode integration",
        summary:
          "A field-oriented stock and shipment tool for barcode-based tracking and operational execution.",
        details: [
          "Tailored for warehouse and shipment teams using handheld devices.",
          "Focuses on accuracy in barcode-driven stock movement records.",
          "Positions desktop software as a direct operational accelerator rather than back-office overhead.",
        ],
      },
      {
        title: "Online E-License Tracking System",
        stack: "Public-sector workflows, web platform, multi-stakeholder process",
        summary:
          "A transparent permit tracking system for municipalities, inspection firms and citizens.",
        details: [
          "Gives multiple stakeholders visibility into the same permit lifecycle.",
          "Makes pending steps easier to monitor digitally.",
          "Provides a foundational digital backbone for structured public process tracking.",
        ],
      },
    ],
    timeline: [
      {
        period: "Today",
        title: "Senior Software Developer, Dentaş Paper Industry Inc.",
        body:
          "Development work shaped around production, shipment, quality and management workflows across enterprise web and Windows applications.",
      },
      {
        period: "Recent Years",
        title: "Expansion into MES and Field Management",
        body:
          "Software concepts focused on production-floor visibility, standardized task flows and stronger central-to-field data circulation.",
      },
      {
        period: "2018",
        title: "Abalıoğlu Textile CRM",
        body:
          "A CRM application centered on marketing visits, complaint management, credit approval and dynamic reporting.",
      },
      {
        period: "2016 - 2018",
        title: "Dentaş CRP",
        body:
          "A web-based operations platform that combines CRM and ERP capabilities across departments from order to sale.",
      },
      {
        period: "2010 - 2014",
        title: "Fabric Production Tracking System",
        body:
          "ERP software used on the ground in textile production, focused on continuity, operational visibility and process tracking.",
      },
    ],
  },
};

const recommendation =
  '"A practical and fast solutions mindset, target-oriented execution, and the ability to finalize a project from scratch."';

export default function Home() {
  const [locale, setLocale] = useState<Locale>("tr");
  const content = contentByLocale[locale];

  return (
    <main className="grid-fade min-h-screen overflow-hidden px-5 py-6 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <section className="glass-card hero-mesh fade-in relative overflow-hidden rounded-[2rem] px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-14">
          <div className="absolute inset-y-0 right-0 hidden w-[42%] bg-[radial-gradient(circle_at_top,rgba(197,106,45,0.28),transparent_58%),linear-gradient(135deg,rgba(29,39,50,0.96),rgba(29,39,50,0.74))] lg:block" />
          <div className="relative z-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="section-title">{content.eyebrow}</p>
                  <p className="mt-3 text-sm font-medium uppercase tracking-[0.2em] text-slate-600">
                    {content.role}
                  </p>
                </div>

                <div className="inline-flex rounded-full border border-[var(--line)] bg-white/80 p-1 shadow-sm">
                  {(["tr", "en"] as Locale[]).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setLocale(lang)}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                        locale === lang
                          ? "bg-slate-900 text-white"
                          : "text-slate-700 hover:bg-white"
                      }`}
                      aria-label={`${content.langLabel}: ${content.switchLabel[lang]}`}
                    >
                      {content.switchLabel[lang]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
                <div className="relative h-36 w-36 overflow-hidden rounded-[2rem] border border-white/60 bg-white/70 shadow-xl sm:h-44 sm:w-44">
                  <Image
                    src="/avatar.svg"
                    alt="Mehmet Akif Hamarat avatar"
                    fill
                    sizes="176px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-3xl font-semibold tracking-[-0.05em] text-slate-900 sm:text-4xl">
                      Mehmet Akif Hamarat
                    </p>
                    <p className="font-mono text-sm uppercase tracking-[0.18em] text-slate-500">
                      {content.role}
                    </p>
                  </div>
                  <h1 className="max-w-4xl text-6xl leading-[0.92] font-semibold tracking-[-0.06em] text-slate-900 sm:text-7xl lg:text-[5.4rem]">
                    {content.heroTitle}
                  </h1>
                  <p className="max-w-3xl text-lg leading-8 text-slate-700 sm:text-xl">
                    {content.heroBody}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {content.links.map((link) => (
                  <a
                    key={link.label}
                    className="rounded-full border border-[var(--line)] bg-white/70 px-5 py-3 text-sm font-medium tracking-[0.04em] text-slate-800 transition hover:-translate-y-0.5 hover:bg-white"
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {content.highlights.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-[var(--line)] bg-[var(--surface-strong)] px-4 py-4 text-sm text-slate-700"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div
              className="fade-in flex flex-col gap-5 rounded-[1.75rem] bg-slate-900/88 p-5 text-stone-100 shadow-2xl"
              data-delay="1"
            >
              <div className="relative overflow-hidden rounded-[1.4rem] border border-white/10 bg-slate-950/40">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,106,45,0.35),transparent_35%)]" />
                <div className="relative aspect-[4/4.7]">
                  <Image
                    src="/profile-portrait.svg"
                    alt="Stylized portrait"
                    fill
                    sizes="(max-width: 1024px) 100vw, 36vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-stone-400">
                  {content.snapshotTitle}
                </p>
                <p className="mt-4 text-2xl font-semibold tracking-[-0.04em]">
                  {content.snapshotBody}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {content.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-[1.25rem] border border-white/12 bg-white/4 p-4"
                  >
                    <p className="text-3xl font-semibold text-[var(--accent)]">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-stone-300">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <article
            className="glass-card fade-in rounded-[2rem] px-6 py-7 sm:px-8"
            data-delay="1"
          >
            <p className="section-title">{locale === "tr" ? "Yaklaşım" : "Approach"}</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-slate-900">
              {content.approachTitle}
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-700">
              {content.approachBody}
            </p>
          </article>

          <article
            className="glass-card fade-in rounded-[2rem] px-6 py-7 sm:px-8"
            data-delay="2"
          >
            <p className="section-title">
              {locale === "tr" ? "Tavsiye" : "Recommendation"}
            </p>
            <blockquote className="mt-4 text-2xl leading-10 tracking-[-0.03em] text-slate-900">
              {recommendation}
            </blockquote>
            <p className="mt-4 font-mono text-sm uppercase tracking-[0.16em] text-slate-500">
              {content.quoteLabel}
            </p>
          </article>
        </section>

        <section
          className="glass-card fade-in rounded-[2rem] px-6 py-7 sm:px-8 lg:px-10"
          data-delay="2"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-title">
                {locale === "tr" ? "Seçili Projeler" : "Selected Projects"}
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-900 sm:text-4xl">
                {content.projectsTitle}
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-600">
              {content.projectsBody}
            </p>
          </div>

          <div className="mt-8 grid gap-4 xl:grid-cols-2">
            {content.projects.map((project) => (
              <article
                key={project.title}
                className="group rounded-[1.5rem] border border-[var(--line)] bg-white/72 p-6 transition hover:-translate-y-1 hover:bg-white"
              >
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-strong)]">
                  {project.stack}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-slate-900">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  {project.summary}
                </p>
                <div className="mt-4 space-y-2">
                  {project.details.map((detail) => (
                    <p
                      key={detail}
                      className="rounded-xl bg-slate-50/90 px-4 py-3 text-sm leading-7 text-slate-600"
                    >
                      {detail}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <article
            className="glass-card fade-in rounded-[2rem] px-6 py-7 sm:px-8 lg:px-10"
            data-delay="3"
          >
            <p className="section-title">{content.timelineTitle}</p>
            <div className="mt-6 space-y-5">
              {content.timeline.map((item) => (
                <div
                  key={item.title}
                  className="grid gap-3 rounded-[1.5rem] border border-[var(--line)] bg-white/55 p-5 md:grid-cols-[140px_1fr]"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500">
                    {item.period}
                  </p>
                  <div>
                    <h3 className="text-xl font-semibold tracking-[-0.03em] text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-700">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article
            className="glass-card fade-in rounded-[2rem] px-6 py-7 sm:px-8 lg:px-10"
            data-delay="3"
          >
            <p className="section-title">{content.profileTitle}</p>
            <div className="mt-4 space-y-6">
              <div className="rounded-[1.5rem] bg-slate-900 px-5 py-6 text-stone-100">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-stone-400">
                  {content.locationLabel}
                </p>
                <p className="mt-2 text-2xl font-semibold">{content.locationValue}</p>
              </div>
              <div className="rounded-[1.5rem] border border-[var(--line)] bg-white/70 p-5">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500">
                  {content.educationLabel}
                </p>
                <p className="mt-2 text-xl font-semibold text-slate-900">
                  {content.educationValue}
                </p>
                <p className="mt-1 text-sm leading-7 text-slate-700">
                  {content.educationYears}
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-[var(--line)] bg-white/70 p-5">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500">
                  {content.languageLabel}
                </p>
                <p className="mt-2 text-xl font-semibold text-slate-900">
                  {content.languageValue}
                </p>
                <p className="mt-1 text-sm leading-7 text-slate-700">
                  {content.languageLevel}
                </p>
              </div>
            </div>
          </article>
        </section>
      </div>
    </main>
  );
}
