"use client";
import { useEffect, useState, useRef } from "react";
import { db, uid, type Product } from "@/lib/db/schema";
import { ensureBrand } from "@/lib/db/seed";
import { useWorkspace } from "@/lib/store/workspace";
import { fmtPrice } from "@/lib/utils";
import { Send, Bot } from "lucide-react";

interface Msg { role: "bot" | "user"; text: string; productId?: string; }

export default function BotSimulatorPage() {
  const { activeBrandId } = useWorkspace();
  const [messages, setMessages] = useState<Msg[]>([
    { role: "bot", text: "Salom! Men Kato — KatalogBot yordamchisi. Mahsulotlarni topishga yordam beraman." },
  ]);
  const [input, setInput] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    (async () => {
      let bid = activeBrandId;
      if (!bid) bid = await ensureBrand();
      const ps = await db.products.where("brandId").equals(bid).equals("active").toArray();
      setProducts(ps);
    })();
  }, [activeBrandId]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  function reply(text: string) {
    const q = text.toLowerCase().trim();

    if (q === "/start" || q.includes("salom") || q.includes("привет") || q.includes("hello")) {
      return { text: "Xush kelibsiz! Buyruqlar: /catalog, /categories, /search, /help" };
    }
    if (q === "/help") {
      return { text: "Buyruqlar:\n/catalog — barcha mahsulotlar\n/categories — kategoriyalar\n/search so‘z — qidirish\n/products — mahsulotlar ro‘yxati" };
    }
    if (q === "/catalog" || q === "/products") {
      if (products.length === 0) return { text: "Hozircha mahsulotlar yo‘q." };
      return {
        text: `Bizda ${products.length} ta mahsulot bor:\n` +
          products.slice(0, 5).map((p, i) => `${i + 1}. ${p.name.uz || p.sku} — ${fmtPrice(p.basePrice, p.currency)}`).join("\n"),
      };
    }
    if (q === "/categories") {
      const cats = [...new Set(products.map((p) => p.categoryId).filter(Boolean))];
      return { text: cats.length ? `Kategoriyalar: ${cats.length} ta` : "Kategoriyalar yo‘q." };
    }
    if (q.startsWith("/search ")) {
      const term = q.slice(8).trim();
      const found = products.filter((p) =>
        Object.values(p.name).join(" ").toLowerCase().includes(term) ||
        p.sku.toLowerCase().includes(term)
      );
      if (found.length === 0) return { text: `"${term}" bo‘yicha hech narsa topilmadi.` };
      return {
        text: `Topildi (${found.length}):\n` +
          found.slice(0, 5).map((p, i) => `${i + 1}. ${p.name.uz || p.sku} — ${fmtPrice(p.basePrice, p.currency)}`).join("\n"),
      };
    }
    if (q.includes("narx") || q.includes("цена") || q.includes("price")) {
      return { text: "Narxlar haqida ma'lumot olish uchun mahsulot nomini yozing, masalan: /search kreslo" };
    }
    if (q.includes("kontakt") || q.includes("aloqa") || q.includes("contact")) {
      return { text: "Biz bilan bog‘lanish: +998 90 000 00 00" };
    }

    // Fallback: search
    const found = products.filter((p) =>
      Object.values(p.name).join(" ").toLowerCase().includes(q)
    );
    if (found.length > 0) {
      return {
        text: `Topildi:\n` +
          found.slice(0, 3).map((p, i) => `${i + 1}. ${p.name.uz || p.sku} — ${fmtPrice(p.basePrice, p.currency)}`).join("\n"),
      };
    }
    return { text: "Tushunmadim. /help buyrug‘ini sinab ko‘ring." };
  }

  function send() {
    if (!input.trim()) return;
    const userMsg: Msg = { role: "user", text: input };
    const botReply = reply(input);
    setMessages((m) => [...m, userMsg, { role: "bot", text: botReply.text }]);
    setInput("");
  }

  return (
    <div className="min-h-screen flex flex-col max-w-2xl mx-auto border-x hairline">
      <header className="h-16 flex items-center gap-3 px-4 border-b hairline bg-surface">
        <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-gallery">
          <Bot className="w-5 h-5" />
        </div>
        <div>
          <p className="font-medium">Kato</p>
          <p className="text-xs text-ink-muted">Katalog yordamchisi</p>
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm whitespace-pre-line ${
              m.role === "user"
                ? "bg-accent text-gallery rounded-br-sm"
                : "surface rounded-bl-sm"
            }`}>
              {m.text}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t hairline bg-surface">
        <div className="flex gap-2 mb-2 overflow-x-auto">
          {["/catalog", "/categories", "/help"].map((cmd) => (
            <button key={cmd} onClick={() => { setInput(cmd); }}
              className="text-xs px-3 py-1.5 rounded border border-line hover:border-accent whitespace-nowrap">
              {cmd}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input value={input} onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Xabar yozing..."
            className="flex-1 surface rounded px-4 py-2.5 bg-transparent outline-none text-sm" />
          <button onClick={send} className="btn btn-primary p-3">
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
