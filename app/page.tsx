const highlights = [
  "Enterprise web uygulamalari",
  "ERP ve CRM sistemleri",
  "ASP.NET ve C# uzmanligi",
  "Windows desktop cozumleri",
];

const metrics = [
  { value: "15+", label: "yil yazilim tecrubesi" },
  { value: "6+", label: "kurumsal proje vitrininde" },
  { value: "2018", label: "Vaybe Proje Yarismasi katilimi" },
];

const timeline = [
  {
    period: "Bugun",
    title: "Senior Software Developer, Dentas Paper Industry Inc.",
    body:
      "Kurumsal web ve Windows uygulamalarini uretim, sevkiyat, kalite ve yonetim akislarina gore sekillendiren gelistirme calismalari.",
  },
  {
    period: "2018",
    title: "Abalioglu Textile CRM",
    body:
      "Pazarlama ziyaretleri, sikayet yonetimi, kredi limit onaylari ve dinamik raporlama ile kurumsal hafizayi guclendiren CRM uygulamasi.",
  },
  {
    period: "2016 - 2018",
    title: "Dentas CRP",
    body:
      "Siparisten satisa kadar farkli departmanlari birlestiren, CRM ve ERP ozellikleri tasiyan web tabanli operasyon platformu.",
  },
  {
    period: "2010 - 2014",
    title: "Fabric Production Tracking System",
    body:
      "Tekstil uretimi icin sahada kullanilan ERP yazilimi; surec takibi, operasyon gorunurlugu ve sureklilik odakli.",
  },
  {
    period: "2008 - 2010",
    title: "Archaeological Excavation Finds Register Program",
    body:
      "Kazilar icin gelistirilen WinForms kayit uygulamasi; uzmanlik disi alanlarda bile problemi hizla sahiplenen bir calisma biciminin ilk orneklerinden biri.",
  },
];

const projects = [
  {
    title: "Dentas CRP",
    summary:
      "Musteri, uretim, sevkiyat, kalite kontrol ve yonetimi ortak bir ekranda bulusturan operasyon merkezi.",
    stack: "ASP.NET, CRM, ERP, raporlama",
  },
  {
    title: "Abalioglu Textile CRM",
    summary:
      "Satis ekipleri icin ziyaret hafizasi, sikayet takibi ve daha hizli kredi surecleri ureten web tabanli CRM.",
    stack: "Web uygulamasi, MsSQL, kurumsal surecler",
  },
  {
    title: "Stock Management Software",
    summary:
      "El terminali kullanan stok ve sevkiyat ekipleri icin barkod, takip ve saha operasyonu yazilimi.",
    stack: "C#, desktop, saha entegrasyonu",
  },
  {
    title: "Online E-Ruhsat Takip Sistemi",
    summary:
      "Belediye, yapi denetim firmasi ve vatandas arasinda ruhsat durumunu seffaflastiran takip sistemi.",
    stack: "Kamu surecleri, web tabanli platform",
  },
];

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/akif-hamarat/" },
  { label: "Kisisel Site", href: "http://akifhamarat.com/" },
  { label: "Blog", href: "https://akeawoodworking.wordpress.com/" },
];

export default function Home() {
  return (
    <main className="grid-fade min-h-screen overflow-hidden px-5 py-6 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <section className="glass-card fade-in relative overflow-hidden rounded-[2rem] px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-14">
          <div className="absolute inset-y-0 right-0 hidden w-[38%] bg-[radial-gradient(circle_at_top,rgba(197,106,45,0.28),transparent_58%),linear-gradient(135deg,rgba(29,39,50,0.96),rgba(29,39,50,0.74))] lg:block" />
          <div className="relative z-10 grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="section-title">Mehmet Akif Hamarat</p>
                <h1 className="max-w-4xl text-5xl leading-none font-semibold tracking-[-0.05em] text-slate-900 sm:text-6xl lg:text-7xl">
                  Kurumsal yazilimi, sahada gercekten isleyen sistemlere
                  donusturen bir gelistirici.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-700 sm:text-xl">
                  Denizli merkezli Senior Software Developer. ASP.NET, C#,
                  desktop uygulamalar ve operasyon odakli web platformlari ile
                  uretimden sevkiyata uzanan is akislarini sade, olculebilir ve
                  surdurulebilir hale getiriyor.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {links.map((link) => (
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
                {highlights.map((item) => (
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
              className="fade-in flex flex-col justify-between gap-4 rounded-[1.75rem] bg-slate-900/88 p-6 text-stone-100 shadow-2xl"
              data-delay="1"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-stone-400">
                  Snapshot
                </p>
                <p className="mt-4 text-3xl font-semibold tracking-[-0.04em]">
                  Enterprise web and windows applications.
                </p>
              </div>
              <div className="space-y-4">
                {metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="border-t border-white/12 pt-4 first:border-t-0 first:pt-0"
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
            <p className="section-title">Yaklasim</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-slate-900">
              Kod yazmaktan daha fazlasi: surec kurmak, gorunurluk saglamak,
              zaman kaybini azaltmak.
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-700">
              LinkedIn profilindeki proje secimleri, Akif Hamarat&apos;in daha
              cok teknik gosteri pesinde degil; operasyonu rahatlatan, ekipler
              arasindaki bilgiyi ortaklastiran ve yonetimin karar hizini artiran
              yazilimlar kurdugunu gosteriyor. Portfolyo dili de bu nedenle
              &quot;estetik vitrin&quot; degil, &quot;gercek etki&quot; uzerine kuruldu.
            </p>
          </article>

          <article
            className="glass-card fade-in rounded-[2rem] px-6 py-7 sm:px-8"
            data-delay="2"
          >
            <p className="section-title">Tavsiye</p>
            <blockquote className="mt-4 text-2xl leading-10 tracking-[-0.03em] text-slate-900">
              &quot;A practical and fast solutions mindset, target-oriented
              execution, and the ability to finalize a project from scratch.&quot;
            </blockquote>
            <p className="mt-4 font-mono text-sm uppercase tracking-[0.16em] text-slate-500">
              LinkedIn recommendation ozeti
            </p>
          </article>
        </section>

        <section
          className="glass-card fade-in rounded-[2rem] px-6 py-7 sm:px-8 lg:px-10"
          data-delay="2"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-title">Secili Projeler</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-900 sm:text-4xl">
                CRM, ERP ve saha operasyonlarinin merkezindeki urunler
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-600">
              Asagidaki kartlar, LinkedIn profilinde herkese acik gorunen proje
              basliklari ve aciklamalar temel alinarak hazirlandi.
            </p>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="group rounded-[1.5rem] border border-[var(--line)] bg-white/70 p-6 transition hover:-translate-y-1 hover:bg-white"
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
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <article
            className="glass-card fade-in rounded-[2rem] px-6 py-7 sm:px-8 lg:px-10"
            data-delay="3"
          >
            <p className="section-title">Kariyer Zaman Cizgisi</p>
            <div className="mt-6 space-y-5">
              {timeline.map((item) => (
                <div
                  key={item.title}
                  className="grid gap-3 rounded-[1.5rem] border border-[var(--line)] bg-white/55 p-5 md:grid-cols-[120px_1fr]"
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
            <p className="section-title">Profil</p>
            <div className="mt-4 space-y-6">
              <div className="rounded-[1.5rem] bg-slate-900 px-5 py-6 text-stone-100">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-stone-400">
                  Konum
                </p>
                <p className="mt-2 text-2xl font-semibold">Merkezefendi, Denizli</p>
              </div>
              <div className="rounded-[1.5rem] border border-[var(--line)] bg-white/70 p-5">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500">
                  Egitim
                </p>
                <p className="mt-2 text-xl font-semibold text-slate-900">
                  Pamukkale Universitesi
                </p>
                <p className="mt-1 text-sm leading-7 text-slate-700">
                  2003 - 2009
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-[var(--line)] bg-white/70 p-5">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500">
                  Dil
                </p>
                <p className="mt-2 text-xl font-semibold text-slate-900">
                  Ingilizce
                </p>
                <p className="mt-1 text-sm leading-7 text-slate-700">
                  Profesyonel calisma yetkinligi
                </p>
              </div>
            </div>
          </article>
        </section>
      </div>
    </main>
  );
}
