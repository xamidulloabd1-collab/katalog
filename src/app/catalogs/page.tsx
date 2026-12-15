"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { db, uid } from "@/lib/db/schema";
import { useWorkspace } from "@/lib/store/workspace";
import { useLiveQuery } from "dexie-react-hooks";
import { ensureBrand } from "@/lib/db/seed";
import { Plus, Eye, Pencil, QrCode } from "lucide-react";
import { toast } from "sonner";
import { TEMPLATES } from "@/lib/templates/registry";

export default function CatalogsPage() {
  const { activeBrandId, setBrand } = useWorkspace();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      if (!activeBrandId) { const id = await ensureBrand(); setBrand(id); }
      setReady(true);
    })();
  }, [activeBrandId, setBrand]);

  const catalogs = useLiveQuery(
    () => activeBrandId ? db.catalogs.where("brandId").equals(activeBrandId).reverse().sortBy("updatedAt") : [],
    [activeBrandId]
  ) || [];

  async function create() {
    if (!activeBrandId) return;
    const id = uid();
    const slug = "catalog-" + id.slice(0, 6);
    const tpl = TEMPLATES[Math.floor(Math.random() * TEMPLATES.length)];
    await db.catalogs.add({
      id, brandId: activeBrandId, title: "Yangi katalog",
      slug, type: "general", collectionIds: [], productIds: [],
      language: "uz", currency: "UZS", theme: tpl.id,
      sections: [
        { id: uid(), type: "cover", config: { title: "Katalog", subtitle: "" }, order: 0 },
        { id: uid(), type: "product-grid", config: { columns: 2 }, order: 1, productBindings: [] },
        { id: uid(), type: "back-cover", config: {}, order: 2 },
      ],
      pages: [{ id: uid(), format: "A4" }],
      version: 1, status: "draft",
      createdAt: Date.now(), updatedAt: Date.now(),
    });
    toast.success("Katalog yaratildi");
  }

  return (
    <div className="container-editorial py-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="eyebrow mb-2">Catalogs</p>
          <h1 className="font-editorial text-4xl sm:text-5xl">Kataloglar</h1>
        </div>
        <button onClick={create} className="btn btn-primary self-start sm:self-auto">
          <Plus className="w-4 h-4" /> Yangi katalog
        </button>
      </div>

      {catalogs.length === 0 ? (
        <div className="surface rounded p-12 text-center">
          <p className="font-editorial text-2xl mb-2">Kataloglar yo‘q</p>
          <p className="text-sm text-ink-muted">Birinchi katalogni yarating.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {catalogs.map((c) => (
            <div key={c.id} className="surface rounded overflow-hidden group hover:shadow-soft transition">
              <div className="aspect-[4/5] overflow-hidden bg-line/30">
                <img src={c.cover || `https://picsum.photos/seed/cat-${c.slug}/900/1125`}
                  alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-4">
                <p className="font-editorial text-xl truncate">{c.title}</p>
                <p className="text-xs text-ink-muted mt-1">{c.sections.length} bo‘lim · {c.productIds.length} mahsulot</p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <Link href={`/catalogs/${c.id}/studio`}
                    className="btn btn-ghost text-xs py-2 justify-center">
                    <Pencil className="w-3 h-3" /> Studiya
                  </Link>
                  <Link href={`/catalogs/${c.id}/preview`}
                    className="btn btn-ghost text-xs py-2 justify-center">
                    <Eye className="w-3 h-3" /> Ko‘rish
                  </Link>
                  <Link href={`/showroom/${c.slug}`}
                    className="btn btn-ghost text-xs py-2 justify-center">
                    Showroom
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
