"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { db, type Inquiry } from "@/lib/db/schema";
import { useLiveQuery } from "dexie-react-hooks";
import { fmtPrice } from "@/lib/utils";
import { ArrowLeft, MessageSquare } from "lucide-react";

export default function InquiryListPage() {
  const params = useParams();
  const slug = String(params.slug);
  const [catId, setCatId] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const all = await db.catalogs.toArray();
      const c = all.find((x) => x.slug === slug) || all[0];
      if (c) setCatId(c.id);
    })();
  }, [slug]);

  const inquiries = useLiveQuery(
    () => catId ? db.inquiries.where("catalogId").equals(catId).reverse().sortBy("createdAt") : [],
    [catId]
  ) || [];

  return (
    <div className="min-h-screen container-editorial py-8">
      <Link href={`/showroom/${slug}`} className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-accent mb-6">
        <ArrowLeft className="w-4 h-4" /> Showroomga qaytish
      </Link>
      <p className="eyebrow mb-2">Inquiries</p>
      <h1 className="font-editorial text-4xl sm:text-5xl mb-8">So‘rovlar</h1>

      {inquiries.length === 0 ? (
        <div className="surface rounded p-12 text-center">
          <MessageSquare className="w-10 h-10 mx-auto mb-4 text-ink-muted" />
          <p className="font-editorial text-2xl mb-2">So‘rovlar yo‘q</p>
          <p className="text-sm text-ink-muted">Mahsulot sahifasidan so‘rovga qo‘shing.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {inquiries.map((i) => (
            <div key={i.id} className="surface rounded p-4 flex flex-wrap items-center gap-4">
              <div className="flex-1 min-w-[200px]">
                <p className="font-editorial text-lg">{i.ref}</p>
                <p className="text-xs text-ink-muted">{i.items.length} ta mahsulot · {i.status}</p>
              </div>
              <p className="font-medium">{fmtPrice(i.estimatedTotal, i.currency)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
