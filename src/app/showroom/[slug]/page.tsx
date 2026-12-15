"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { db, type Catalog, type Product, type Collection, type Brand } from "@/lib/db/schema";
import { useLiveQuery } from "dexie-react-hooks";
import { Search, Heart, GitCompare, MessageSquare } from "lucide-react";
import { fmtPrice } from "@/lib/utils";

export default function ShowroomPage() {
  const params = useParams();
  const slug = String(params.slug);
  const [cat, setCat] = useState<Catalog | null>(null);
  const [brand, setBrand] = useState<Brand | null>(null);
  const [q, setQ] = useState("");
  const [catFilter, setCatFilter] = useState<string>("all");

  useEffect(() => {
    (async () => {
      const all = await db.catalogs.toArray();
      const c = all.find((x) => x.slug === slug) || all[0];
      if (c) {
        setCat(c);
        const b = await db.brands.get(c.brandId);
        setBrand(b || null);
      }
    })();
  }, [slug]);

  const products = useLiveQuery(
    () => cat ? db.products.where("brandId").equals(cat.brandId).equals("active").toArray() : [],
    [cat]
  ) || [];

  const collections = useLiveQuery(
    () => cat ? db.collections.where("brandId").equals(cat.brandId).equals("active").toArray() : [],
    [cat]
  ) || [];

  const categories = useLiveQuery(
    () => cat ? db.categories.where("brandId").equals(cat.brandId).toArray() : [],
    [cat]
  ) || [];

  const filtered = products.filter((p) => {
    if (catFilter !== "all" && p.categoryId !== catFilter) return false;
    if (!q) return true;
    const s = Object.values(p.name).join(" ").toLowerCase();
    return s.includes(q.toLowerCase()) || p.sku.toLowerCase().includes(q.toLowerCase());
  });

  if (!cat) return <div className="min-h-screen flex items-center justify-center text-ink-muted">Yuklanmoqda...</div>;

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 backdrop-blur bg-gallery/85 border-b hairline">
        <div className="container-editorial h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-editorial text-xl">{brand?.name || "Showroom"}</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link href={`/showroom/${slug}/favorites`} className="hover:text-accent transition inline-flex items-center gap-1.5">
              <Heart className="w-4 h-4" /> Sevimlilar
            </Link>
            <Link href={`/showroom/${slug}/compare`} className="hover:text-accent transition inline-flex items-center gap-1.5">
              <GitCompare className="w-4 h-4" /> Taqqoslash
            </Link>
            <Link href={`/showroom/${slug}/inquiry`} className="hover:text-accent transition inline-flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4" /> So‘rov
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="container-editorial py-12 sm:py-16 text-center">
        <p className="eyebrow mb-4">Digital Showroom</p>
        <h1 className="font-editorial text-4xl sm:text-6xl md:text-7xl leading-tight mb-6">
          {cat.title}
        </h1>
        <p className="text-ink-muted max-w-2xl mx-auto">{cat.description || brand?.description}</p>
      </section>

      {/* Filters */}
      <section className="container-editorial pb-8">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)}
              placeholder="Mahsulot qidirish..."
              className="w-full surface rounded pl-10 pr-3 py-2.5 bg-transparent outline-none text-sm" />
          </div>
          <div className="flex gap-2 overflow-x-auto">
            <button onClick={() => setCatFilter("all")}
              className={`px-4 py-2 text-sm rounded whitespace-nowrap transition ${
                catFilter === "all" ? "bg-accent text-gallery" : "surface"
              }`}>Barchasi</button>
            {categories.map((c) => (
              <button key={c.id} onClick={() => setCatFilter(c.id)}
                className={`px-4 py-2 text-sm rounded whitespace-nowrap transition ${
                  catFilter === c.id ? "bg-accent text-gallery" : "surface"
                }`}>{c.name.uz}</button>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="container-editorial pb-20">
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-ink-muted">
            <p className="font-editorial text-2xl mb-2">Hech narsa topilmadi</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filtered.map((p) => (
              <Link key={p.id} href={`/showroom/${slug}/product/${p.id}`}
                className="group block">
                <div className="aspect-[4/5] overflow-hidden rounded bg-line/30">
                  <img src={p.images[0]} alt={p.name.uz || ""}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
                <div className="mt-3">
                  <p className="font-editorial text-lg truncate">{p.name.uz || p.sku}</p>
                  <p className="text-xs text-ink-muted">{p.sku}</p>
                  <p className="mt-1 font-medium text-sm">{fmtPrice(p.basePrice, p.currency)}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
