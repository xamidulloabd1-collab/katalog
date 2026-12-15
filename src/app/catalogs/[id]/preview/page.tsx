"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { db, type Catalog, type Product } from "@/lib/db/schema";
import { getTemplate } from "@/lib/templates/registry";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PreviewPage() {
  const params = useParams();
  const id = String(params.id);
  const [cat, setCat] = useState<Catalog | null>(null);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    (async () => {
      const c = await db.catalogs.get(id);
      if (!c) return;
      setCat(c);
      const ps = await db.products.where("brandId").equals(c.brandId).toArray();
      setProducts(ps);
    })();
  }, [id]);

  if (!cat) return <div className="p-12 text-center text-ink-muted">Yuklanmoqda...</div>;
  const tpl = getTemplate(cat.theme);

  return (
    <div className="min-h-screen" style={{ background: tpl.palette.bg, color: tpl.palette.ink }}>
      <div className="sticky top-0 z-30 px-4 py-3 flex items-center justify-between" style={{ background: tpl.palette.bg }}>
        <Link href={`/catalogs/${id}/studio`} className="inline-flex items-center gap-2 text-sm">
          <ArrowLeft className="w-4 h-4" /> Studiyaga qaytish
        </Link>
        <span className="text-xs uppercase tracking-widest opacity-60">{cat.title}</span>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-12">
        {cat.sections.map((s) => (
          <div key={s.id}>
            {s.type === "cover" && (
              <div className="aspect-[3/4] flex flex-col items-center justify-center text-center">
                <h1 className="font-editorial text-5xl sm:text-7xl leading-tight">
                  {s.config.title || cat.title}
                </h1>
                {s.config.subtitle && (
                  <p className="mt-4 text-sm uppercase tracking-[0.3em] opacity-70">{s.config.subtitle}</p>
                )}
              </div>
            )}
            {s.type === "editorial-intro" && (
              <p className="font-editorial text-2xl sm:text-3xl leading-relaxed max-w-2xl">
                {s.config.text || ""}
              </p>
            )}
            {s.type === "product-grid" && (
              <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${s.config.columns || 2}, minmax(0,1fr))` }}>
                {(s.productBindings || []).map((pid) => {
                  const p = products.find((x) => x.id === pid);
                  if (!p) return null;
                  return (
                    <div key={p.id}>
                      <div className="aspect-[4/5] overflow-hidden">
                        <img src={p.images[0]} alt="" className="w-full h-full object-cover" />
                      </div>
                      <p className="font-editorial text-lg mt-2">{p.name.uz || p.sku}</p>
                      <p className="text-xs opacity-60">{p.sku}</p>
                    </div>
                  );
                })}
              </div>
            )}
            {s.type === "featured-product" && (() => {
              const p = products.find((x) => x.id === s.productBindings?.[0]);
              if (!p) return null;
              return (
                <div className="grid sm:grid-cols-2 gap-6 items-center">
                  <div className="aspect-square overflow-hidden">
                    <img src={p.images[0]} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest opacity-60 mb-2">Featured</p>
                    <p className="font-editorial text-3xl">{p.name.uz || p.sku}</p>
                    <p className="mt-2 text-sm opacity-70">{p.shortDesc?.uz}</p>
                  </div>
                </div>
              );
            })()}
            {s.type === "back-cover" && (
              <div className="aspect-[3/4] flex flex-col items-center justify-center text-center">
                <p className="font-editorial text-3xl">Rahmat</p>
                <p className="text-xs mt-2 uppercase tracking-widest opacity-60">KatalogBot</p>
              </div>
            )}
            {s.type === "contact-cta" && (
              <div className="text-center">
                <p className="font-editorial text-3xl mb-2">Biz bilan bog‘laning</p>
                <p className="text-sm opacity-70">+998 90 000 00 00</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
