"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { db, type Product } from "@/lib/db/schema";
import { toast } from "sonner";
import { ArrowLeft, Save, Trash2 } from "lucide-react";
import Link from "next/link";

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  const id = String(params.id);
  const [p, setP] = useState<Product | null>(null);
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [price, setPrice] = useState("");
  const [desc, setDesc] = useState("");
  const [status, setStatus] = useState<Product["status"]>("active");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    (async () => {
      const prod = await db.products.get(id);
      if (!prod) { toast.error("Mahsulot topilmadi"); router.push("/atelier"); return; }
      setP(prod);
      setName(prod.name.uz || prod.name.en || "");
      setSku(prod.sku);
      setPrice(String(prod.basePrice));
      setDesc(prod.fullDesc?.uz || prod.fullDesc?.en || "");
      setStatus(prod.status);
    })();
  }, [id, router]);

  async function save() {
    if (!p) return;
    setBusy(true);
    try {
      await db.products.update(id, {
        name: { ...p.name, uz: name, en: name },
        sku,
        basePrice: Number(price) || 0,
        fullDesc: { ...(p.fullDesc || {}), uz: desc, en: desc },
        status,
        updatedAt: Date.now(),
      });
      toast.success("Saqlandi");
    } catch (e) { toast.error("Xatolik"); }
    finally { setBusy(false); }
  }

  async function remove() {
    if (!confirm("O‘chirishni tasdiqlaysizmi?")) return;
    await db.products.delete(id);
    toast.success("O‘chirildi");
    router.push("/atelier");
  }

  if (!p) return <div className="container-editorial py-12 text-ink-muted">Yuklanmoqda...</div>;

  return (
    <div className="container-editorial py-8 max-w-3xl">
      <Link href="/atelier" className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-accent mb-6">
        <ArrowLeft className="w-4 h-4" /> Atelyega qaytish
      </Link>
      <p className="eyebrow mb-2">Product Atelier</p>
      <h1 className="font-editorial text-4xl sm:text-5xl mb-8">{name || "Mahsulot"}</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="aspect-square rounded overflow-hidden surface">
          <img src={p.images[0] || "https://picsum.photos/seed/empty/600/600"} alt={name} className="w-full h-full object-cover" />
        </div>
        <div className="space-y-4">
          <div>
            <label className="eyebrow block mb-2">Nomi</label>
            <input value={name} onChange={(e) => setName(e.target.value)}
              className="w-full surface rounded px-4 py-3 bg-transparent outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="eyebrow block mb-2">SKU</label>
              <input value={sku} onChange={(e) => setSku(e.target.value)}
                className="w-full surface rounded px-4 py-3 bg-transparent outline-none" />
            </div>
            <div>
              <label className="eyebrow block mb-2">Narx</label>
              <input type="number" value={price} onChange={(e) => setPrice(e.target.value)}
                className="w-full surface rounded px-4 py-3 bg-transparent outline-none" />
            </div>
          </div>
          <div>
            <label className="eyebrow block mb-2">Holat</label>
            <select value={status} onChange={(e) => setStatus(e.target.value as Product["status"])}
              className="w-full surface rounded px-4 py-3 bg-transparent outline-none">
              <option value="draft">Draft</option>
              <option value="active">Faol</option>
              <option value="hidden">Yashirin</option>
              <option value="archived">Arxivlangan</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <label className="eyebrow block mb-2">Tavsif</label>
        <textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={5}
          className="w-full surface rounded px-4 py-3 bg-transparent outline-none" />
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <button onClick={save} disabled={busy} className="btn btn-primary disabled:opacity-50">
          <Save className="w-4 h-4" /> {busy ? "Saqlanmoqda..." : "Saqlash"}
        </button>
        <button onClick={remove} className="btn btn-ghost text-red-600">
          <Trash2 className="w-4 h-4" /> O‘chirish
        </button>
      </div>
    </div>
  );
}
