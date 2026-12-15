"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { db, type Collection, uid } from "@/lib/db/schema";
import { useWorkspace } from "@/lib/store/workspace";
import { useLiveQuery } from "dexie-react-hooks";
import { ensureBrand } from "@/lib/db/seed";
import { Plus, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export default function CollectionsPage() {
  const { activeBrandId, setBrand } = useWorkspace();
  const [brandReady, setBrandReady] = useState(false);

  useEffect(() => {
    (async () => {
      if (!activeBrandId) { const id = await ensureBrand(); setBrand(id); }
      setBrandReady(true);
    })();
  }, [activeBrandId, setBrand]);

  const collections = useLiveQuery(
    () => activeBrandId ? db.collections.where("brandId").equals(activeBrandId).sortBy("order") : [],
    [activeBrandId]
  ) || [];

  async function create() {
    if (!activeBrandId) return;
    const id = uid();
    await db.collections.add({
      id, brandId: activeBrandId,
      name: { uz: "Yangi kolleksiya", ru: "Новая коллекция", en: "New collection" },
      productIds: [], order: collections.length + 1, status: "draft",
    });
    toast.success("Kolleksiya yaratildi");
  }

  return (
    <div className="container-editorial py-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="eyebrow mb-2">Collections</p>
          <h1 className="font-editorial text-4xl sm:text-5xl">Kolleksiyalar</h1>
        </div>
        <button onClick={create} className="btn btn-primary self-start sm:self-auto">
          <Plus className="w-4 h-4" /> Yangi kolleksiya
        </button>
      </div>

      {collections.length === 0 ? (
        <div className="surface rounded p-12 text-center">
          <p className="font-editorial text-2xl mb-2">Kolleksiyalar yo‘q</p>
          <p className="text-sm text-ink-muted">Birinchi kolleksiyangizni yarating.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {collections.map((c) => (
            <Link key={c.id} href={`/collections/${c.id}`}
              className="surface rounded overflow-hidden group hover:shadow-soft transition block">
              <div className="aspect-[4/3] overflow-hidden bg-line/30">
                <img src={c.cover || `https://picsum.photos/seed/col-${c.id.slice(0,6)}/800/600`}
                  alt={c.name.uz || ""} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-4">
                <p className="font-editorial text-xl">{c.name.uz || c.name.en}</p>
                <p className="text-xs text-ink-muted mt-1">{c.productIds.length} ta mahsulot</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider text-ink-muted">{c.status}</span>
                  <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-accent transition" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
