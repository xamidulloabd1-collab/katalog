"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { KatalogBotLogo } from "@/components/brand/Logo";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { useWorkspace } from "@/lib/store/workspace";
import { ArrowRight, Sparkles, Layout, QrCode, MessageSquare, FileText, Layers, Menu, X, Eye } from "lucide-react";
import { TEMPLATES } from "@/lib/templates/registry";

export default function LandingPage() {
  const { lang, setLang } = useWorkspace();
  const t = dictionaries[lang];
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <main className="min-h-screen overflow-x-hidden">
      <header className="sticky top-0 z-50 glass border-b hairline">
        <div className="container-editorial flex items-center justify-between h-16">
          <Link href="/" className="shrink-0"><KatalogBotLogo /></Link>

          <nav className="hidden lg:flex items-center gap-1">
            <Link href="/atelier" className="px-3 py-2 text-sm rounded hover:text-accent hover:bg-line/30 transition">{t.nav.atelier}</Link>
            <Link href="/collections" className="px-3 py-2 text-sm rounded hover:text-accent hover:bg-line/30 transition">{t.nav.collections}</Link>
            <Link href="/catalogs" className="px-3 py-2 text-sm rounded hover:text-accent hover:bg-line/30 transition">{t.nav.catalogs}</Link>
            <Link href="/showroom/maison-autumn-2025" className="px-3 py-2 text-sm rounded hover:text-accent hover:bg-line/30 transition">Showroom</Link>
            <Link href="/bot-simulator" className="px-3 py-2 text-sm rounded hover:text-accent hover:bg-line/30 transition">Kato</Link>
          </nav>

          <div className="flex items-center gap-2">
            <select value={lang} onChange={(e) => setLang(e.target.value as any)}
              className="text-xs bg-transparent border rounded px-2 py-1.5 cursor-pointer"
              aria-label="Language">
              <option value="uz">UZ</option><option value="ru">RU</option><option value="en">EN</option>
            </select>
            <Link href="/onboarding" className="btn btn-primary text-xs px-3 sm:px-4 py-2 whitespace-nowrap">
              <span className="hidden sm:inline">{t.landing.ctaPrimary}</span>
              <span className="sm:hidden">Boshlash</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 -mr-2" aria-label="Menu">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t hairline bg-surface animate-fade-up">
            <nav className="container-editorial py-4 flex flex-col gap-1 text-sm">
              {[
                { href: "/atelier", label: t.nav.atelier },
                { href: "/collections", label: t.nav.collections },
                { href: "/catalogs", label: t.nav.catalogs },
                { href: "/showroom/maison-autumn-2025", label: "Showroom" },
                { href: "/bot-simulator", label: "Kato" },
              ].map((n) => (
                <Link key={n.href} href={n.href} onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded hover:bg-line/40 transition">{n.label}</Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="container-editorial pt-10 sm:pt-16 md:pt-24 pb-12 md:pb-20 grid lg:grid-cols-12 gap-8 lg:gap-10 items-end">
        <div className="lg:col-span-7 animate-fade-up max-w-2xl">
          <p className="eyebrow mb-4 sm:mb-5 inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--accent-2)" }} />
            {t.landing.eyebrow}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl xl:text-[68px] leading-[0.98] tracking-tight">
            {t.landing.headline}
          </h1>
          <p className="mt-5 sm:mt-6 text-base md:text-lg text-ink-muted max-w-xl">
            {t.landing.subhead}
          </p>
          <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
            <Link href="/onboarding" className="btn btn-primary justify-center group">
              {t.landing.ctaPrimary}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </Link>
            <Link href="/showroom/maison-autumn-2025" className="btn btn-ghost justify-center">
              <Eye className="w-4 h-4" /> {t.landing.ctaSecondary}
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 relative animate-fade-in mt-4 lg:mt-0 max-w-md mx-auto lg:max-w-none w-full">
          <div className="aspect-[4/5] max-h-[520px] lg:max-h-[560px] rounded-xl overflow-hidden surface shadow-lift">
            <img
              src="https://picsum.photos/seed/hero-kb/900/1125"
              alt="Showroom preview"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
          <div className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 surface rounded-lg px-3 sm:px-4 py-2 sm:py-3 shadow-soft animate-float">
            <p className="eyebrow mb-1 text-[10px]">Autumn 2025</p>
            <p className="font-editorial text-base sm:text-xl">Maison Gallery</p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="container-editorial py-12 sm:py-16 border-t hairline">
        <p className="eyebrow mb-6 sm:mb-8">Platforma imkoniyatlari</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {[
            { icon: Layers, title: "12 shablon", desc: "Har bir soha uchun individual editorial shablonlar." },
            { icon: Layout, title: "Kompozitsiya studiyasi", desc: "Kataloglarni drag-and-drop orqali tuzing." },
            { icon: Sparkles, title: "Lukbuklar", desc: "Interaktiv hotspontlar bilan editorial lukbuklar." },
            { icon: QrCode, title: "QR kataloglar", desc: "Chop etiladigan QR materiallar va kataloglar." },
            { icon: MessageSquare, title: "Kato bot", desc: "Telegram simulyator orqali mahsulotlarni kashf eting." },
            { icon: FileText, title: "Eksportlar", desc: "PDF, XLSX, CSV va statik HTML kataloglar." },
          ].map((f, i) => (
            <div key={f.title}
              className="surface rounded-lg p-5 sm:p-6 hover:shadow-soft hover:-translate-y-0.5 transition-all duration-300 group"
              style={{ animationDelay: `${i * 60}ms` }}>
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition"
                style={{ background: "color-mix(in srgb, var(--accent) 10%, transparent)" }}>
                <f.icon className="w-5 h-5" style={{ color: "var(--accent)" }} />
              </div>
              <h3 className="font-editorial text-xl sm:text-2xl mb-2">{f.title}</h3>
              <p className="text-sm text-ink-muted">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TEMPLATES */}
      <section className="container-editorial py-12 sm:py-16 border-t hairline">
        <p className="eyebrow mb-2">12 ta shablon</p>
        <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl mb-8 sm:mb-10">
          Har bir soha uchun individual uslub
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {TEMPLATES.map((tpl) => (
            <article key={tpl.id}
              className="surface rounded-lg overflow-hidden group hover:shadow-lift hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img src={tpl.cover} alt={tpl.name} loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 pointer-events-none"
                  style={{ background: `linear-gradient(180deg, ${tpl.palette.bg}00 40%, ${tpl.palette.bg}ee 100%)` }} />
                <span className="absolute top-3 left-3 text-[10px] uppercase tracking-wider px-2 py-1 rounded backdrop-blur"
                  style={{ background: `${tpl.palette.bg}cc`, color: tpl.palette.ink }}>
                  {tpl.industry}
                </span>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-editorial text-xl sm:text-2xl leading-tight" style={{ color: tpl.palette.ink }}>
                    {tpl.name}
                  </p>
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <p className="text-xs text-ink-muted leading-relaxed flex-1">{tpl.description}</p>
                <div className="mt-3 flex gap-1.5">
                  {tpl.sampleImages.slice(0, 3).map((src, i) => (
                    <div key={i} className="flex-1 aspect-square rounded overflow-hidden bg-line/30">
                      <img src={src} alt="" loading="lazy" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider text-ink-muted">
                    {tpl.layout.grid} · {tpl.layout.columns} col
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-ink-muted group-hover:text-accent group-hover:translate-x-1 transition" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="container-editorial py-8 sm:py-10 border-t hairline flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-muted text-center sm:text-left">
        <span>© 2026 KatalogBot — Mahsulotlaringizni namoyish qiling.</span>
        <span>Editorial Digital Showroom</span>
      </footer>
    </main>
  );
}
