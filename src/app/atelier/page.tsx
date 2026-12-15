"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { db, type Product, type Brand } from "@/lib/db/schema";
import { ensureBrand } from "@/lib/db/seed";
import { useWorkspace } from "@/lib/store/workspace";
import { useLiveQuery } from "dexie-react-hooks";
import { fmtPrice } from "@/lib/utils";
import { Plus, Search, Pencil, Archive } from "lucide-react";
import { toast } from "sonner";

export default function AtelierPage() {
  const { activeBrandId, setBrand } = useWorkspace();
  const [brand, setBrandState] = useState<Brand | null>(null);
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | Product["status"]>("all");

  useEffect(() => {
    (async () => {
      const id = activeBrandId || await ensureBrand();
      if (!activeBrandId) setBrand(id);
      const b = await db.brands.get(id);
      setBrandState(b || null);
    })();
  }, [activeBrandId, setBrand]);

  const products = useLiveQuery(
    () => activeBrandId ? db.products.where("brandId").equals(activeBrandId).reverse().sortBy("updatedAt") : [],
    [activeBrandId]
  ) || [];

  const filtered = products.filter((p) => {
    if (statusFilter !== "all" && p.status !== statusFilter) return false;
    if (!q) return true;
    const name = Object.values(p.name).join(" ").toLowerCase();
    return name.includes(q.toLowerCase()) || p.sku.toLowerCase().includes(q.toLowerCase());
  });

  async function archive(id: string) {
    await db.products.update(id, { status: "archived", updatedAt: Date.now() });
    toast.success("Arxivlandi");
  }

  return (
    <div className="container-editorial py-8">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="eyebrow mb-2">Product Atelier</p>
          <h1 className="font-editorial text-5xl">Mahsulotlar</h1>
          <p className="text-sm text-ink-muted mt-2">{brand?.name} · {filtered.length} ta mahsulot</p>
        </div>
        <Link href="/atelier/products/new" className="btn btn-primary">
          <Plus className="w-4 h-4" /> Yangi mahsulot
        </Link>
      </div>
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)}
            placeholder="Nomi yoki SKU bo‘yicha qidirish..."
            className="w-full surface rounded pl-10 pr-3 py-2.5 bg-transparent outline-none text-sm" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as any)}
          className="surface rounded px-3 py-2.5 bg-transparent text-sm outline-none">
          <option value="all">Barcha holatlar</option>
          <option value="draft">Draft</option>
          <option value="active">Faol</option>
          <option value="hidden">Yashirin</option>
          <option value="archived">Arxivlangan</option>
        </select>
      </div>
      {filtered.length === 0 ? (
        <div className="surface rounded p-12 text-center">
          <p className="font-editorial text-2xl mb-2">Mahsulotlar topilmadi</p>
          <p className="text-sm text-ink-muted mb-6">Birinchi mahsulotingizni qo‘shing.</p>
          <Link href="/atelier/products/new" className="btn btn-primary">Yangi mahsulot</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((p) => (
            <div key={p.id} className="surface rounded overflow-hidden group hover:shadow-soft transition">
              <div className="aspect-square overflow-hidden bg-line/30">
                <img src={p.images[0] || "https://picsum.photos/seed/empty/600/600"}
                  alt={p.name.uz || ""} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-editorial text-lg truncate">{p.name.uz || p.name.en || p.sku}</p>
                    <p className="text-xs text-ink-muted">{p.sku}</p>
                  </div>
                  <span className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded ${
                    p.status === "active" ? "bg-green-500/10 text-green-700" :
                    p.status === "draft" ? "bg-yellow-500/10 text-yellow-700" :
                    p.status === "archived" ? "bg-red-500/10 text-red-700" : "bg-gray-500/10 text-gray-600"
                  }`}>{p.status}</span>
                </div>
                <p className="mt-2 font-medium">{fmtPrice(p.basePrice, p.currency)}</p>
                <div className="mt-3 flex items-center gap-2">
                  <Link href={`/atelier/products/${p.id}`}
                    className="flex-1 btn btn-ghost text-xs py-2 justify-center">
                    <Pencil className="w-3.5 h-3.5" /> Tahrir
                  </Link>
                  {p.status !== "archived" && (
                    <button onClick={() => archive(p.id)}
                      className="btn btn-ghost text-xs py-2 px-3" title="Arxivlash">
                      <Archive className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
