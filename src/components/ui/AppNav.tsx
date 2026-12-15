"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { KatalogBotLogo } from "@/components/brand/Logo";
import { useWorkspace } from "@/lib/store/workspace";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { useTheme } from "next-themes";
import {
  Menu, X, Sun, Moon, Monitor, Package, Layers, BookOpen, Eye,
  Image, MessageSquare, FileText, BarChart3, Bot, Settings, Home,
} from "lucide-react";

const NAV = [
  { href: "/atelier", key: "atelier", icon: Package },
  { href: "/collections", key: "collections", icon: Layers },
  { href: "/catalogs", key: "catalogs", icon: BookOpen },
  { href: "/lookbooks", key: "lookbooks", icon: Image },
  { href: "/inquiries", key: "inquiries", icon: MessageSquare },
  { href: "/price-books", key: "priceBooks", icon: FileText },
  { href: "/insights", key: "insights", icon: BarChart3 },
  { href: "/bot-studio", key: "bot", icon: Bot },
];

export function AppNav() {
  const pathname = usePathname();
  const { lang, setLang, theme, setTheme } = useWorkspace();
  const { setTheme: setNextTheme } = useTheme();
  const t = dictionaries[lang];
  const [open, setOpen] = useState(false);

  function cycleTheme() {
    const next = theme === "light" ? "dark" : theme === "dark" ? "system" : "light";
    setTheme(next);
    setNextTheme(next);
  }

  const ThemeIcon = theme === "dark" ? Moon : theme === "light" ? Sun : Monitor;

  return (
    <>
      <header className="sticky top-0 z-50 border-b hairline glass">
        <div className="container-editorial h-16 flex items-center justify-between gap-3">
          <Link href="/" onClick={() => setOpen(false)} className="shrink-0">
            <KatalogBotLogo size="md" />
          </Link>

          <nav className="hidden xl:flex items-center gap-0.5">
            {NAV.map((n) => {
              const active = pathname.startsWith(n.href);
              return (
                <Link key={n.href} href={n.href}
                  className={`relative px-3 py-2 text-sm rounded transition-all duration-200 inline-flex items-center gap-1.5 whitespace-nowrap ${
                    active ? "text-accent font-medium" : "text-ink hover:text-accent"
                  }`}>
                  <n.icon className="w-3.5 h-3.5" />
                  <span>{t.nav[n.key as keyof typeof t.nav]}</span>
                  {active && (
                    <span className="absolute bottom-0 left-2 right-2 h-[2px] rounded-full"
                      style={{ background: "var(--accent)" }} />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <button onClick={cycleTheme}
              className="p-2 rounded hover:bg-line/40 transition" title="Mavzu" aria-label="Theme">
              <ThemeIcon className="w-4 h-4" />
            </button>
            <select value={lang} onChange={(e) => setLang(e.target.value as any)}
              className="text-xs bg-transparent border rounded px-1.5 py-1.5 cursor-pointer hidden sm:block"
              aria-label="Language">
              <option value="uz">UZ</option><option value="ru">RU</option><option value="en">EN</option>
            </select>
            <Link href="/showroom/maison-autumn-2025"
              className="hidden md:inline-flex btn btn-ghost text-xs px-3 py-2 items-center gap-1.5">
              <Eye className="w-3.5 h-3.5" /> Showroom
            </Link>
            <button onClick={() => setOpen((v) => !v)}
              className="xl:hidden p-2 rounded hover:bg-line/40 transition" aria-label="Menu">
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="xl:hidden border-t hairline bg-surface animate-fade-up max-h-[calc(100vh-4rem)] overflow-y-auto">
            <nav className="container-editorial py-3 grid grid-cols-2 gap-1.5">
              {NAV.map((n) => {
                const active = pathname.startsWith(n.href);
                return (
                  <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
                    className={`flex items-center gap-2 px-3 py-3 rounded text-sm transition ${
                      active ? "bg-accent text-gallery" : "hover:bg-line/40"
                    }`}>
                    <n.icon className="w-4 h-4" />
                    {t.nav[n.key as keyof typeof t.nav]}
                  </Link>
                );
              })}
              <Link href="/showroom/maison-autumn-2025" onClick={() => setOpen(false)}
                className="flex items-center gap-2 px-3 py-3 rounded text-sm hover:bg-line/40">
                <Eye className="w-4 h-4" /> Showroom
              </Link>
              <Link href="/settings" onClick={() => setOpen(false)}
                className="flex items-center gap-2 px-3 py-3 rounded text-sm hover:bg-line/40">
                <Settings className="w-4 h-4" /> Sozlamalar
              </Link>
              <Link href="/" onClick={() => setOpen(false)}
                className="flex items-center gap-2 px-3 py-3 rounded text-sm hover:bg-line/40">
                <Home className="w-4 h-4" /> Bosh sahifa
              </Link>
              <select value={lang} onChange={(e) => setLang(e.target.value as any)}
                className="col-span-2 text-sm bg-transparent border rounded px-3 py-2.5 cursor-pointer">
                <option value="uz">O‘zbekcha</option>
                <option value="ru">Русский</option>
                <option value="en">English</option>
              </select>
            </nav>
          </div>
        )}
      </header>

      {/* Mobile bottom nav — faqat kichik ekranlarda */}
      <nav className="xl:hidden fixed bottom-0 left-0 right-0 z-40 border-t hairline glass flex items-center justify-around py-1.5"
        style={{ paddingBottom: "max(0.375rem, env(safe-area-inset-bottom))" }}>
        {[
          { href: "/atelier", icon: Package, label: "Atelye" },
          { href: "/catalogs", icon: BookOpen, label: "Katalog" },
          { href: "/collections", icon: Layers, label: "Kolleksiya" },
          { href: "/inquiries", icon: MessageSquare, label: "So‘rov" },
          { href: "/bot-simulator", icon: Bot, label: "Kato" },
        ].map((n) => {
          const active = pathname.startsWith(n.href);
          return (
            <Link key={n.href} href={n.href}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] transition ${
                active ? "text-accent" : "text-ink-muted"
              }`}>
              <n.icon className="w-4 h-4" />
              {n.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
