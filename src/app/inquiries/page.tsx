"use client";
import { useEffect } from "react";
import Link from "next/link";
import { db } from "@/lib/db/schema";
import { useWorkspace } from "@/lib/store/workspace";
import { useLiveQuery } from "dexie-react-hooks";
import { ensureBrand } from "@/lib/db/seed";
import { fmtPrice } from "@/lib/utils";
import { MessageSquare } from "lucide-react";

export default function InquiriesPage() {
  const { activeBrandId, setBrand } = useWorkspace();
  useEffect(() => {
    (async () => {
      if (!activeBrandId) { const id = await ensureBrand(); setBrand(id); }
    })();
  }, [activeBrandId, setBrand]);

  const inquiries = useLiveQuery(
    () => activeBrandId ? db.inquiries.where("brandId").equals(activeBrandId).reverse().sortBy("createdAt") : [],
    [activeBrandId]
  ) || [];

  return (
    <div className="container-editorial py-8">
      <p className="eyebrow mb-2">Inquiry Desk</p>
      <h1 className="font-editorial text-4xl sm:text-5xl mb-8">So‘rovlar</h1>

      {inquiries.length === 0 ? (
        <div className="surface rounded p-12 text-center">
          <MessageSquare className="w-10 h-10 mx-auto mb-4 text-ink-muted" />
          <p className="font-editorial text-2xl mb-2">So‘rovlar yo‘q</p>
          <p className="text-sm text-ink-muted">Showroom yoki bot orqali so‘rov yarating.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {inquiries.map((i) => (
            <Link key={i.id} href={`/inquiries/${i.id}`}
              className="surface rounded p-4 flex flex-wrap items-center gap-4 hover:shadow-soft transition block">
              <div className="flex-1 min-w-[200px]">
                <p className="font-editorial text-lg">{i.ref}</p>
                <p className="text-xs text-ink-muted">
                  {i.items.length} ta mahsulot · {i.source} · {new Date(i.createdAt).toLocaleDateString("uz-UZ")}
                </p>
              </div>
              <span className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded ${
                i.status === "new" ? "bg-blue-500/10 text-blue-700" :
                i.status === "responded" ? "bg-green-500/10 text-green-700" :
                "bg-gray-500/10 text-gray-600"
              }`}>{i.status}</span>
              <p className="font-medium">{fmtPrice(i.estimatedTotal, i.currency)}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
