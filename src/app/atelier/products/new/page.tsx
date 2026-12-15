"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { db, uid } from "@/lib/db/schema";
import { useWorkspace } from "@/lib/store/workspace";
import { toast } from "sonner";

export default function NewProductPage() {
  const router = useRouter();
  const { activeBrandId } = useWorkspace();
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [price, setPrice] = useState("");
  const [desc, setDesc] = useState("");
  const [busy, setBusy] = useState(false);

  async function save() {
    if (!activeBrandId) { toast.error("Brend tanlanmagan"); return; }
    if (!name || !sku) { toast.error("Nom va SKU majburiy"); return; }
    setBusy(true);
    try {
      const now = Date.now();
      await db.products.add({
        id: uid(), brandId: activeBrandId,
        name: { uz: name, ru: name, en: name },
        slug: sku.toLowerCase().replace(/\s+/g, "-"),
        sku, shortDesc: { uz: desc, en: desc }, fullDesc: { uz: desc, en: desc },
        images: [`https://picsum.photos/seed/${sku}/800/1000`],
        specs: {}, attributeValues: {},
        basePrice: Number(price) || 0, currency: "UZS",
        availability: "available", tags: [], relatedIds: [],
        status: "active", createdAt: now, updatedAt: now,
      });
      toast.success("Mahsulot yaratildi");
      router.push("/atelier");
    } catch (e) {
      toast.error("Xatolik: " + (e as Error).message);
    } finally { setBusy(false); }
  }

  return (
    <div className="container-editorial py-8 max-w-2xl">
      <p className="eyebrow mb-2">Product Atelier</p>
      <h1 className="font-editorial text-5xl mb-8">Yangi mahsulot</h1>
      <div className="space-y-4">
        <div>
          <label className="eyebrow block mb-2">Nomi *</label>
          <input value={name} onChange={(e) => setName(e.target.value)}
            className="w-full surface rounded px-4 py-3 bg-transparent outline-none" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="eyebrow block mb-2">SKU *</label>
            <input value={sku} onChange={(e) => setSku(e.target.value)}
              className="w-full surface rounded px-4 py-3 bg-transparent outline-none" />
          </div>
          <div>
            <label className="eyebrow block mb-2">Narx (UZS)</label>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)}
              className="w-full surface rounded px-4 py-3 bg-transparent outline-none" />
          </div>
        </div>
        <div>
          <label className="eyebrow block mb-2">Tavsif</label>
          <textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={4}
            className="w-full surface rounded px-4 py-3 bg-transparent outline-none" />
        </div>
        <div className="flex gap-3 pt-4">
          <button onClick={() => router.back()} className="btn btn-ghost">Bekor</button>
          <button onClick={save} disabled={busy} className="btn btn-primary disabled:opacity-50">
            {busy ? "Saqlanmoqda..." : "Saqlash"}
          </button>
        </div>
      </div>
    </div>
  );
}
