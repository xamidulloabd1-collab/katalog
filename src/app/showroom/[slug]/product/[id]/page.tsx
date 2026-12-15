"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { db, type Product, type Catalog, uid } from "@/lib/db/schema";
import { fmtPrice } from "@/lib/utils";
import { ArrowLeft, Heart, GitCompare, MessageSquare } from "lucide-react";
import { toast } from "sonner";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = String(params.slug);
  const id = String(params.id);
  const [p, setP] = useState<Product | null>(null);
  const [cat, setCat] = useState<Catalog | null>(null);
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    (async () => {
      const prod = await db.products.get(id);
      setP(prod || null);
      const all = await db.catalogs.toArray();
      setCat(all.find((x) => x.slug === slug) || all[0] || null);
    })();
  }, [id, slug]);

  async function addInquiry() {
    if (!p || !cat) return;
    const key = `inq-${cat.id}-${p.id}`;
    const existing = await db.inquiries.where("idempotencyKey").equals(key).first();
    if (existing) { toast.info("Bu mahsulot allaqachon so‘rovda"); return; }
    await db.inquiries.add({
      id: uid(), ref: "INQ-" + Date.now().toString().slice(-6),
      brandId: cat.brandId, catalogId: cat.id,
      items: [{
        productId: p.id,
        productSnapshot: { name: p.name, sku: p.sku, currency: p.currency, images: p.images },
        quantity: 1, unitPrice: p.basePrice,
        priceSnapshot: { price: p.basePrice, currency: p.currency, contactForPrice: p.availability === "contact" },
      }],
      currency: p.currency, estimatedTotal: p.basePrice, hasUnpriced: false,
      source: "showroom", status: "new",
      statusHistory: [{ status: "new", at: Date.now() }],
      internalNotes: [], createdAt: Date.now(), updatedAt: Date.now(),
      idempotencyKey: key,
    });
    toast.success("So‘rovga qo‘shildi");
  }

  if (!p) return <div className="min-h-screen flex items-center justify-center text-ink-muted">Yuklanmoqda...</div>;

  return (
    <div className="min-h-screen pb-24 lg:pb-0">
      <div className="container-editorial py-4 sm:py-6">
        <Link href={`/showroom/${slug}`} className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-accent mb-4 sm:mb-6">
          <ArrowLeft className="w-4 h-4" /> Showroomga qaytish
        </Link>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12">
          <div>
            <div className="aspect-square overflow-hidden rounded surface">
              <img src={p.images[imgIdx]} alt={p.name.uz || ""} className="w-full h-full object-cover" />
            </div>
            {p.images.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-2">
                {p.images.map((src, i) => (
                  <button key={i} onClick={() => setImgIdx(i)}
                    className={`aspect-square overflow-hidden rounded border-2 transition ${
                      i === imgIdx ? "border-accent" : "border-transparent"
                    }`}>
                    <img src={src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="eyebrow mb-3">{p.sku}</p>
            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl mb-3">{p.name.uz || p.sku}</h1>
            <p className="text-xl sm:text-3xl mb-4 sm:mb-6">{fmtPrice(p.basePrice, p.currency)}</p>
            <p className="text-ink-muted mb-6 text-sm sm:text-base">{p.fullDesc?.uz || p.shortDesc?.uz || ""}</p>

            {Object.keys(p.specs).length > 0 && (
              <div className="mb-6">
                <p className="eyebrow mb-3">Spetsifikatsiya</p>
                <dl className="space-y-2 text-sm">
                  {Object.entries(p.specs).map(([k, v]) => (
                    <div key={k} className="flex justify-between border-b border-line pb-2">
                      <dt className="text-ink-muted">{k}</dt>
                      <dd>{String(v)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <div className="hidden sm:flex flex-wrap gap-3">
              <button onClick={addInquiry} className="btn btn-primary">
                <MessageSquare className="w-4 h-4" /> So‘rovga qo‘shish
              </button>
              <button className="btn btn-ghost"><Heart className="w-4 h-4" /> Sevimli</button>
              <button className="btn btn-ghost"><GitCompare className="w-4 h-4" /> Taqqoslash</button>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky mobile CTA */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 p-3 border-t hairline glass z-40"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
        <button onClick={addInquiry} className="btn btn-primary w-full">
          <MessageSquare className="w-4 h-4" /> So‘rovga qo‘shish
        </button>
      </div>
    </div>
  );
}
