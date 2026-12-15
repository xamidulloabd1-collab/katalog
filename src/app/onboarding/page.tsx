"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ensureBrand } from "@/lib/db/seed";
import { useWorkspace } from "@/lib/store/workspace";
import { toast } from "sonner";

const INDUSTRIES = ["Furniture", "Fashion", "Electronics", "Construction", "Beauty", "Home Decor", "Textile", "Handmade", "Wholesale", "Design Studio"];
const CURRENCIES = ["UZS", "USD", "EUR", "RUB"];
const TEMPLATES = ["maison-gallery", "atelier-edition", "circuit-archive", "bloom-collection"];

export default function OnboardingPage() {
  const router = useRouter();
  const { setBrand, completeOnboarding } = useWorkspace();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("Maison Objects");
  const [industry, setIndustry] = useState("Furniture");
  const [currency, setCurrency] = useState("UZS");
  const [template, setTemplate] = useState("maison-gallery");
  const [busy, setBusy] = useState(false);
  const total = 5;

  async function finish() {
    setBusy(true);
    try {
      const id = await ensureBrand();
      setBrand(id);
      completeOnboarding();
      toast.success("Brend yaratildi");
      router.push("/atelier");
    } catch (e) {
      toast.error("Xatolik: " + (e as Error).message);
    } finally { setBusy(false); }
  }

  return (
    <main className="min-h-screen flex flex-col">
      <header className="container-editorial h-16 flex items-center justify-between border-b hairline">
        <span className="font-editorial text-xl">KatalogBot</span>
        <span className="text-xs text-ink-muted">Qadam {step + 1} / {total}</span>
      </header>
      <div className="flex-1 container-editorial max-w-2xl py-12">
        <div className="w-full h-1 bg-line rounded overflow-hidden mb-10">
          <div className="h-full transition-all" style={{ width: `${((step + 1) / total) * 100}%`, background: "var(--accent)" }} />
        </div>
        {step === 0 && (
          <div className="animate-fade-up">
            <p className="eyebrow mb-3">01 — Soha</p>
            <h1 className="font-editorial text-4xl mb-6">Biznesingiz sohasini tanlang</h1>
            <div className="grid grid-cols-2 gap-3">
              {INDUSTRIES.map((i) => (
                <button key={i} onClick={() => setIndustry(i)}
                  className={`p-4 rounded text-left border transition ${industry === i ? "border-accent bg-accent/5" : "border-line hover:border-accent/50"}`}>
                  {i}
                </button>
              ))}
            </div>
          </div>
        )}
        {step === 1 && (
          <div className="animate-fade-up">
            <p className="eyebrow mb-3">02 — Brend</p>
            <h1 className="font-editorial text-4xl mb-6">Brend nomi</h1>
            <input value={name} onChange={(e) => setName(e.target.value)}
              className="w-full surface rounded px-4 py-3 text-lg bg-transparent outline-none"
              placeholder="Masalan: Maison Objects" />
          </div>
        )}
        {step === 2 && (
          <div className="animate-fade-up">
            <p className="eyebrow mb-3">03 — Valyuta</p>
            <h1 className="font-editorial text-4xl mb-6">Asosiy valyuta</h1>
            <div className="grid grid-cols-4 gap-3">
              {CURRENCIES.map((c) => (
                <button key={c} onClick={() => setCurrency(c)}
                  className={`p-4 rounded border transition ${currency === c ? "border-accent bg-accent/5" : "border-line"}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}
        {step === 3 && (
          <div className="animate-fade-up">
            <p className="eyebrow mb-3">04 — Shablon</p>
            <h1 className="font-editorial text-4xl mb-6">Showroom shabloni</h1>
            <div className="grid grid-cols-2 gap-3">
              {TEMPLATES.map((tpl) => (
                <button key={tpl} onClick={() => setTemplate(tpl)}
                  className={`p-5 rounded border text-left transition ${template === tpl ? "border-accent bg-accent/5" : "border-line hover:border-accent/50"}`}>
                  <p className="eyebrow">{tpl}</p>
                  <p className="font-editorial text-xl mt-1 capitalize">{tpl.replace("-", " ")}</p>
                </button>
              ))}
            </div>
          </div>
        )}
        {step === 4 && (
          <div className="animate-fade-up">
            <p className="eyebrow mb-3">05 — Tayyor</p>
            <h1 className="font-editorial text-4xl mb-6">Hammasi tayyor</h1>
            <ul className="space-y-2 text-sm">
              <li><span className="text-ink-muted">Brend:</span> {name}</li>
              <li><span className="text-ink-muted">Soha:</span> {industry}</li>
              <li><span className="text-ink-muted">Valyuta:</span> {currency}</li>
              <li><span className="text-ink-muted">Shablon:</span> {template}</li>
            </ul>
            <p className="mt-6 text-sm text-ink-muted">Demo mahsulotlar va katalog avtomatik yaratiladi.</p>
          </div>
        )}
        <div className="mt-10 flex justify-between">
          <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}
            className="btn btn-ghost disabled:opacity-40">Orqaga</button>
          {step < total - 1 ? (
            <button onClick={() => setStep((s) => s + 1)} className="btn btn-primary">Keyingi</button>
          ) : (
            <button onClick={finish} disabled={busy} className="btn btn-primary disabled:opacity-50">
              {busy ? "Yaratilmoqda..." : "Boshlash"}
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
