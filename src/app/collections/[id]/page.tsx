"use client";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { db, type Collection } from "@/lib/db/schema";
import { useLiveQuery } from "dexie-react-hooks";
import { toast } from "sonner";
import Link from "next/link";
import { ArrowLeft, Plus, X } from "lucide-react";

export default function CollectionDetailPage() {
  const params = useParams();
  const id = String(params.id);
  const [col, setCol] = useState<Collection | null>(null);
  const [name, setName] = useState("");
  const [story, setStory] = useState("");

  useEffect(() => {
    (async () => {
      const c = await db.collections.get(id);
      if (c) { setCol(c); setName(c.name.uz || ""); setStory(c.story?.uz || ""); }
    })();
  }, [id]);

  const products = useLiveQuery(
    () => col ? db.products.where("brandId").equals(col.brandId).toArray() : [],
    [col]
  ) || [];

  const inCol = products.filter((p) => col?.productIds.includes(p.id));
  const available = products.filter((p) => !col?.productIds.includes(p.id));

  async function addProduct(pid: string) {
    if (!col) return;
    await db.collections.update(id, { productIds: [...col.productIds, pid] });
    setCol({ ...col, productIds: [...col.productIds, pid] });
    toast.success("Qo‘shildi");
  }

  async function removeProduct(pid: string) {
    if (!col) return;
    const next = col.productIds.filter((x) => x !== pid);
    await db.collections.update(id, { productIds: next });
    setCol({ ...col, productIds: next });
  }

  async function save() {
    if (!col) return;
    await db.collections.update(id, {
      name: { ...col.name, uz: name, en: name },
      story: { ...(col.story || {}), uz: story, en: story },
    });
    toast.success("Saqlandi");
  }

  if (!col) return <div className="container-editorial py-12 text-ink-muted">Yuklanmoqda...</div>;

  return (
    <div className="container-editorial py-6 sm:py-8">
      <Link href="/collections" className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-accent mb-6">
        <ArrowLeft className="w-4 h-4" /> Kolleksiyalarga qaytish
      </Link>

      <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <p className="eyebrow mb-2">Kolleksiya</p>
            <input value={name} onChange={(e) => setName(e.target.value)}
              className="font-editorial text-3xl sm:text-4xl md:text-5xl bg-transparent outline-none w-full border-b border-line pb-2" />
          </div>
          <div>
            <label className="eyebrow block mb-2">Hikoya</label>
            <textarea value={story} onChange={(e) => setStory(e.target.value)} rows={4}
              className="w-full surface rounded px-4 py-3 bg-transparent outline-none" />
          </div>
          <button onClick={save} className="btn btn-primary">Saqlash</button>

          <div className="pt-6 border-t hairline">
            <p className="eyebrow mb-4">Kolleksiyadagi mahsulotlar ({inCol.length})</p>
            {inCol.length === 0 ? (
              <p className="text-sm text-ink-muted">Hozircha bo‘sh.</p>
            ) : (
              <div className="grid sm:grid-cols-2 gap-3">
                {inCol.map((p) => (
                  <div key={p.id} className="surface rounded p-3 flex items-center gap-3">
                    <img src={p.images[0]} alt="" className="w-14 h-14 sm:w-16 sm:h-16 rounded object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate text-sm sm:text-base">{p.name.uz || p.sku}</p>
                      <p className="text-xs text-ink-muted">{p.sku}</p>
                    </div>
                    <button onClick={() => removeProduct(p.id)} className="p-1.5 hover:text-red-600">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="surface rounded p-4 lg:sticky lg:top-20">
            <p className="eyebrow mb-3">Qo‘shish mumkin</p>
            <div className="space-y-2 max-h-[500px] overflow-y-auto">
              {available.length === 0 ? (
                <p className="text-xs text-ink-muted">Barcha mahsulotlar qo‘shilgan.</p>
              ) : available.map((p) => (
                <button key={p.id} onClick={() => addProduct(p.id)}
                  className="w-full flex items-center gap-3 p-2 rounded hover:bg-line/30 text-left transition">
                  <img src={p.images[0]} alt="" className="w-12 h-12 rounded object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">{p.name.uz || p.sku}</p>
                    <p className="text-xs text-ink-muted">{p.sku}</p>
                  </div>
                  <Plus className="w-4 h-4 text-ink-muted" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
