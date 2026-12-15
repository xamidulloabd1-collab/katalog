"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { db, uid, type Catalog, type CatalogSection, type Product } from "@/lib/db/schema";
import { useLiveQuery } from "dexie-react-hooks";
import { toast } from "sonner";
import Link from "next/link";
import { ArrowLeft, Plus, Trash2, Save, Eye, ArrowUp, ArrowDown, Menu, X } from "lucide-react";
import { getTemplate } from "@/lib/templates/registry";

const SECTION_TYPES = [
  { type: "cover", label: "Muqova" },
  { type: "editorial-intro", label: "Editorial kirish" },
  { type: "full-width-image", label: "To‘liq rasm" },
  { type: "product-grid", label: "Mahsulotlar grid" },
  { type: "featured-product", label: "Tanlangan mahsulot" },
  { type: "spec-table", label: "Spetsifikatsiya jadvali" },
  { type: "price-list", label: "Narx jadvali" },
  { type: "collection-showcase", label: "Kolleksiya" },
  { type: "comparison", label: "Taqqoslash" },
  { type: "contact-cta", label: "Aloqa CTA" },
  { type: "back-cover", label: "Orqa muqova" },
];

export default function StudioPage() {
  const params = useParams();
  const id = String(params.id);
  const [cat, setCat] = useState<Catalog | null>(null);
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [leftOpen, setLeftOpen] = useState(false);
  const [rightOpen, setRightOpen] = useState(false);

  useEffect(() => {
    (async () => {
      const c = await db.catalogs.get(id);
      if (c) { setCat(c); setSelectedSection(c.sections[0]?.id || null); }
    })();
  }, [id]);

  const products = useLiveQuery(
    async () => {
      if (!cat) return [];
      const all = await db.products.where("brandId").equals(cat.brandId).toArray();
      return all.filter((p) => p.status === "active");
    },
    [cat]
  ) || [];

  async function persist(next: Catalog) {
    setSaving(true);
    try {
      await db.catalogs.update(id, { ...next, updatedAt: Date.now() });
      setCat(next);
    } finally { setSaving(false); }
  }

  function updateSection(sid: string, patch: Partial<CatalogSection>) {
    if (!cat) return;
    const next = { ...cat, sections: cat.sections.map((s) => s.id === sid ? { ...s, ...patch } : s) };
    persist(next);
  }

  function addSection(type: string) {
    if (!cat) return;
    const s: CatalogSection = {
      id: uid(), type, config: {}, order: cat.sections.length,
      productBindings: type === "product-grid" ? [] : undefined,
    };
    const next = { ...cat, sections: [...cat.sections, s] };
    persist(next);
    setSelectedSection(s.id);
    setLeftOpen(false);
    toast.success("Bo‘lim qo‘shildi");
  }

  function removeSection(sid: string) {
    if (!cat) return;
    const next = { ...cat, sections: cat.sections.filter((s) => s.id !== sid) };
    persist(next);
  }

  function move(sid: string, dir: -1 | 1) {
    if (!cat) return;
    const idx = cat.sections.findIndex((s) => s.id === sid);
    if (idx < 0) return;
    const swap = idx + dir;
    if (swap < 0 || swap >= cat.sections.length) return;
    const arr = [...cat.sections];
    [arr[idx], arr[swap]] = [arr[swap], arr[idx]];
    persist({ ...cat, sections: arr });
  }

  function toggleProduct(sid: string, pid: string) {
    if (!cat) return;
    const s = cat.sections.find((x) => x.id === sid);
    if (!s) return;
    const list = s.productBindings || [];
    const next = list.includes(pid) ? list.filter((x) => x !== pid) : [...list, pid];
    updateSection(sid, { productBindings: next });
    if (!cat.productIds.includes(pid)) {
      persist({ ...cat, productIds: [...cat.productIds, pid] });
    }
  }

  async function saveAll() {
    if (!cat) return;
    await db.catalogs.update(id, { ...cat, updatedAt: Date.now() });
    toast.success("Saqlandi");
  }

  if (!cat) return <div className="container-editorial py-12 text-ink-muted">Yuklanmoqda...</div>;

  const tpl = getTemplate(cat.theme);
  const sel = cat.sections.find((s) => s.id === selectedSection);

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <header className="border-b hairline bg-surface sticky top-0 z-30">
        <div className="px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <Link href="/catalogs" className="text-ink-muted hover:text-accent shrink-0">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <button onClick={() => setLeftOpen(true)} className="lg:hidden p-1.5 -ml-1">
              <Menu className="w-4 h-4" />
            </button>
            <span className="font-editorial text-base sm:text-lg truncate">{cat.title}</span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <span className="text-xs text-ink-muted hidden lg:inline">
              {saving ? "Saqlanmoqda..." : "Avtosaqlash"}
            </span>
            <button onClick={saveAll} className="btn btn-primary text-xs py-2 px-3">
              <Save className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Saqlash</span>
            </button>
            <Link href={`/catalogs/${id}/preview`} className="btn btn-ghost text-xs py-2 px-3">
              <Eye className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Preview</span>
            </Link>
            <button onClick={() => setRightOpen(true)} className="lg:hidden p-1.5">
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[280px_1fr_300px] relative">
        {/* Left sidebar - desktop */}
        <aside className="hidden lg:block border-r hairline bg-surface p-4 overflow-y-auto max-h-[calc(100vh-56px)] sticky top-14">
          <p className="eyebrow mb-3">Bo‘limlar</p>
          <div className="space-y-1.5 mb-6">
            {cat.sections.map((s, i) => (
              <div key={s.id} onClick={() => setSelectedSection(s.id)}
                className={`group flex items-center gap-2 p-2 rounded cursor-pointer transition ${
                  selectedSection === s.id ? "bg-accent text-gallery" : "hover:bg-line/40"
                }`}>
                <span className="text-[10px] opacity-60">{i + 1}</span>
                <span className="flex-1 text-sm truncate">
                  {SECTION_TYPES.find((t) => t.type === s.type)?.label || s.type}
                </span>
                <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition">
                  <button onClick={(e) => { e.stopPropagation(); move(s.id, -1); }} className="p-1"><ArrowUp className="w-3 h-3" /></button>
                  <button onClick={(e) => { e.stopPropagation(); move(s.id, 1); }} className="p-1"><ArrowDown className="w-3 h-3" /></button>
                  <button onClick={(e) => { e.stopPropagation(); removeSection(s.id); }} className="p-1 hover:text-red-400"><Trash2 className="w-3 h-3" /></button>
                </div>
              </div>
            ))}
          </div>
          <p className="eyebrow mb-3">Qo‘shish</p>
          <div className="space-y-1.5">
            {SECTION_TYPES.map((st) => (
              <button key={st.type} onClick={() => addSection(st.type)}
                className="w-full text-left text-xs px-3 py-2 rounded border border-line hover:border-accent transition flex items-center gap-2">
                <Plus className="w-3 h-3" /> {st.label}
              </button>
            ))}
          </div>
        </aside>

        {/* Mobile left drawer */}
        {leftOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-black/40" onClick={() => setLeftOpen(false)}>
            <div className="absolute left-0 top-0 bottom-0 w-[85%] max-w-sm bg-surface p-4 overflow-y-auto animate-slide-in-right"
              onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-4">
                <p className="eyebrow">Bo‘limlar</p>
                <button onClick={() => setLeftOpen(false)}><X className="w-4 h-4" /></button>
              </div>
              <div className="space-y-1.5 mb-6">
                {cat.sections.map((s, i) => (
                  <div key={s.id} onClick={() => { setSelectedSection(s.id); setLeftOpen(false); }}
                    className={`flex items-center gap-2 p-2.5 rounded cursor-pointer transition ${
                      selectedSection === s.id ? "bg-accent text-gallery" : "hover:bg-line/40"
                    }`}>
                    <span className="text-[10px] opacity-60">{i + 1}</span>
                    <span className="flex-1 text-sm">{SECTION_TYPES.find((t) => t.type === s.type)?.label || s.type}</span>
                  </div>
                ))}
              </div>
              <p className="eyebrow mb-3">Qo‘shish</p>
              <div className="space-y-1.5">
                {SECTION_TYPES.map((st) => (
                  <button key={st.type} onClick={() => addSection(st.type)}
                    className="w-full text-left text-xs px-3 py-2.5 rounded border border-line hover:border-accent transition flex items-center gap-2">
                    <Plus className="w-3 h-3" /> {st.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Center canvas */}
        <main className="p-4 sm:p-8 overflow-y-auto lg:max-h-[calc(100vh-56px)]">
          <div className="max-w-3xl mx-auto space-y-6">
            {cat.sections.map((s) => (
              <div key={s.id} onClick={() => setSelectedSection(s.id)}
                className={`rounded overflow-hidden transition cursor-pointer ${
                  selectedSection === s.id ? "ring-2 ring-accent" : ""
                }`}
                style={{ background: tpl.palette.bg, color: tpl.palette.ink }}>
                <SectionPreview section={s} products={products} tpl={tpl} />
              </div>
            ))}
          </div>
        </main>

        {/* Right sidebar - desktop */}
        <aside className="hidden lg:block border-l hairline bg-surface p-4 overflow-y-auto max-h-[calc(100vh-56px)] sticky top-14">
          {!sel ? (
            <p className="text-sm text-ink-muted">Bo‘lim tanlang</p>
          ) : (
            <Inspector sel={sel} products={products} updateSection={updateSection} toggleProduct={toggleProduct} />
          )}
        </aside>

        {/* Mobile right drawer */}
        {rightOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-black/40" onClick={() => setRightOpen(false)}>
            <div className="absolute right-0 top-0 bottom-0 w-[85%] max-w-sm bg-surface p-4 overflow-y-auto animate-slide-in-right"
              onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-4">
                <p className="eyebrow">Inspektor</p>
                <button onClick={() => setRightOpen(false)}><X className="w-4 h-4" /></button>
              </div>
              {!sel ? <p className="text-sm text-ink-muted">Bo‘lim tanlang</p> : (
                <Inspector sel={sel} products={products} updateSection={updateSection} toggleProduct={toggleProduct} />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Inspector({ sel, products, updateSection, toggleProduct }: {
  sel: CatalogSection; products: Product[];
  updateSection: (sid: string, patch: Partial<CatalogSection>) => void;
  toggleProduct: (sid: string, pid: string) => void;
}) {
  return (
    <div className="space-y-4">
      <div>
        <p className="eyebrow mb-2">Inspektor</p>
        <p className="font-editorial text-lg">
          {SECTION_TYPES.find((t) => t.type === sel.type)?.label || sel.type}
        </p>
      </div>

      {sel.type === "cover" && (
        <>
          <div>
            <label className="eyebrow block mb-1.5">Sarlavha</label>
            <input value={sel.config.title || ""}
              onChange={(e) => updateSection(sel.id, { config: { ...sel.config, title: e.target.value } })}
              className="w-full surface rounded px-3 py-2 bg-transparent outline-none text-sm" />
          </div>
          <div>
            <label className="eyebrow block mb-1.5">Subtitr</label>
            <input value={sel.config.subtitle || ""}
              onChange={(e) => updateSection(sel.id, { config: { ...sel.config, subtitle: e.target.value } })}
              className="w-full surface rounded px-3 py-2 bg-transparent outline-none text-sm" />
          </div>
        </>
      )}

      {sel.type === "editorial-intro" && (
        <div>
          <label className="eyebrow block mb-1.5">Matn</label>
          <textarea value={sel.config.text || ""} rows={5}
            onChange={(e) => updateSection(sel.id, { config: { ...sel.config, text: e.target.value } })}
            className="w-full surface rounded px-3 py-2 bg-transparent outline-none text-sm" />
        </div>
      )}

      {sel.type === "product-grid" && (
        <>
          <div>
            <label className="eyebrow block mb-1.5">Ustunlar</label>
            <select value={sel.config.columns || 2}
              onChange={(e) => updateSection(sel.id, { config: { ...sel.config, columns: Number(e.target.value) } })}
              className="w-full surface rounded px-3 py-2 bg-transparent outline-none text-sm">
              <option value={1}>1</option><option value={2}>2</option>
              <option value={3}>3</option><option value={4}>4</option>
            </select>
          </div>
          <div>
            <p className="eyebrow mb-2">Mahsulotlar ({sel.productBindings?.length || 0})</p>
            <div className="space-y-1 max-h-64 overflow-y-auto">
              {products.map((p) => {
                const on = sel.productBindings?.includes(p.id);
                return (
                  <button key={p.id} onClick={() => toggleProduct(sel.id, p.id)}
                    className={`w-full flex items-center gap-2 p-1.5 rounded text-left text-xs transition ${
                      on ? "bg-accent/10 border border-accent" : "hover:bg-line/30"
                    }`}>
                    <img src={p.images[0]} alt="" className="w-8 h-8 rounded object-cover" />
                    <span className="flex-1 truncate">{p.name.uz || p.sku}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}

      {sel.type === "featured-product" && (
        <div>
          <label className="eyebrow block mb-2">Mahsulot</label>
          <select value={sel.productBindings?.[0] || ""}
            onChange={(e) => updateSection(sel.id, { productBindings: e.target.value ? [e.target.value] : [] })}
            className="w-full surface rounded px-3 py-2 bg-transparent outline-none text-sm">
            <option value="">Tanlang...</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>{p.name.uz || p.sku}</option>
            ))}
          </select>
        </div>
      )}

      {(sel.type === "spec-table" || sel.type === "price-list" || sel.type === "comparison") && (
        <p className="text-xs text-ink-muted">
          Bu bo‘lim katalogdagi barcha mahsulotlar asosida avtomatik shakllanadi.
        </p>
      )}
    </div>
  );
}

function SectionPreview({ section, products, tpl }: {
  section: CatalogSection; products: Product[]; tpl: any;
}) {
  const { type, config, productBindings } = section;

  if (type === "cover") {
    return (
      <div className="aspect-[4/5] sm:aspect-[3/4] flex flex-col items-center justify-center text-center p-8 sm:p-16">
        <p className="font-editorial text-3xl sm:text-5xl md:text-6xl leading-tight" style={{ color: tpl.palette.ink }}>
          {config.title || "Katalog"}
        </p>
        {config.subtitle && (
          <p className="mt-4 text-sm uppercase tracking-[0.3em]" style={{ color: tpl.palette.ink, opacity: 0.7 }}>
            {config.subtitle}
          </p>
        )}
      </div>
    );
  }

  if (type === "editorial-intro") {
    return (
      <div className="p-6 sm:p-12">
        <p className="font-editorial text-lg sm:text-2xl leading-relaxed" style={{ color: tpl.palette.ink }}>
          {config.text || "Editorial matn kiriting..."}
        </p>
      </div>
    );
  }

  if (type === "product-grid") {
    const cols = config.columns || 2;
    const list = (productBindings || []).map((pid) => products.find((p) => p.id === pid)).filter(Boolean) as Product[];
    if (list.length === 0) {
      return <div className="p-8 text-center text-sm opacity-60" style={{ color: tpl.palette.ink }}>Mahsulotlar tanlanmagan</div>;
    }
    const gridCols = cols === 1 ? "grid-cols-1" : cols === 2 ? "grid-cols-2" : cols === 3 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2 md:grid-cols-4";
    return (
      <div className={`p-4 sm:p-8 grid gap-3 sm:gap-4 ${gridCols}`}>
        {list.map((p) => (
          <div key={p.id} className="rounded overflow-hidden" style={{ background: `${tpl.palette.bg}cc` }}>
            <div className="aspect-[4/5] overflow-hidden">
              <img src={p.images[0]} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="p-2 sm:p-3">
              <p className="font-editorial text-xs sm:text-base truncate" style={{ color: tpl.palette.ink }}>
                {p.name.uz || p.sku}
              </p>
              <p className="text-[10px] sm:text-xs mt-1" style={{ color: tpl.palette.ink, opacity: 0.7 }}>
                {p.sku}
              </p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === "featured-product") {
    const p = products.find((x) => x.id === productBindings?.[0]);
    if (!p) return <div className="p-8 text-center text-sm opacity-60" style={{ color: tpl.palette.ink }}>Mahsulot tanlanmagan</div>;
    return (
      <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 p-4 sm:p-8 items-center">
        <div className="aspect-square overflow-hidden rounded">
          <img src={p.images[0]} alt="" className="w-full h-full object-cover" />
        </div>
        <div>
          <p className="eyebrow mb-2" style={{ color: tpl.palette.accent }}>Featured</p>
          <p className="font-editorial text-xl sm:text-3xl mb-3" style={{ color: tpl.palette.ink }}>
            {p.name.uz || p.sku}
          </p>
          <p className="text-xs sm:text-sm" style={{ color: tpl.palette.ink, opacity: 0.7 }}>
            {p.shortDesc?.uz || ""}
          </p>
        </div>
      </div>
    );
  }

  if (type === "back-cover") {
    return (
      <div className="aspect-[4/5] sm:aspect-[3/4] flex flex-col items-center justify-center p-8 sm:p-16 text-center">
        <p className="font-editorial text-2xl" style={{ color: tpl.palette.ink }}>Rahmat</p>
        <p className="text-xs mt-2 uppercase tracking-widest" style={{ color: tpl.palette.ink, opacity: 0.6 }}>
          KatalogBot
        </p>
      </div>
    );
  }

  if (type === "contact-cta") {
    return (
      <div className="p-6 sm:p-12 text-center">
        <p className="font-editorial text-xl sm:text-3xl mb-3" style={{ color: tpl.palette.ink }}>
          Biz bilan bog‘laning
        </p>
        <p className="text-xs sm:text-sm" style={{ color: tpl.palette.ink, opacity: 0.7 }}>
          +998 90 000 00 00 · info@katalogbot.uz
        </p>
      </div>
    );
  }

  return <div className="p-8 text-center text-sm opacity-60" style={{ color: tpl.palette.ink }}>{type}</div>;
}
