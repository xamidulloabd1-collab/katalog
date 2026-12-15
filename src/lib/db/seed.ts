import { db, uid } from "./schema";

const IMG = (seed: string, w = 800, h = 1000) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export async function seedDemo(brandId: string) {
  const now = Date.now();

  const catFurniture = uid();
  const catLighting = uid();
  await db.categories.bulkAdd([
    { id: catFurniture, brandId, name: { uz: "Mebel", ru: "Мебель", en: "Furniture" }, order: 1, active: true },
    { id: catLighting, brandId, name: { uz: "Yoritish", ru: "Освещение", en: "Lighting" }, order: 2, active: true },
  ]);

  const products = [
    { n: { uz: "Nordik kreslo", ru: "Нордик кресло", en: "Nordic Armchair" }, sku: "FRN-001", price: 3200000, cat: catFurniture, tag: "seating" },
    { n: { uz: "Oak stol", ru: "Дубовый стол", en: "Oak Table" }, sku: "FRN-002", price: 5400000, cat: catFurniture, tag: "table" },
    { n: { uz: "Chiroq Arco", ru: "Лампа Arco", en: "Arco Lamp" }, sku: "LGT-001", price: 1850000, cat: catLighting, tag: "lamp" },
    { n: { uz: "Minimal shkaf", ru: "Минимальный шкаф", en: "Minimal Wardrobe" }, sku: "FRN-003", price: 7800000, cat: catFurniture, tag: "storage" },
  ];

  const productIds: string[] = [];
  for (const p of products) {
    const id = uid();
    productIds.push(id);
    await db.products.add({
      id, brandId, name: p.n, slug: p.sku.toLowerCase(),
      sku: p.sku, categoryId: p.cat,
      shortDesc: { uz: "Premium sifatli mahsulot", en: "Premium quality product" },
      fullDesc: { uz: "Qo‘lda ishlangan, tabiiy materiallardan.", en: "Handcrafted from natural materials." },
      images: [IMG(p.sku + "a"), IMG(p.sku + "b")],
      specs: { Material: "Oak / Linen", Warranty: "2 years" },
      attributeValues: {}, basePrice: p.price, currency: "UZS",
      availability: "available", tags: [p.tag, "new"],
      relatedIds: [], status: "active",
      createdAt: now, updatedAt: now,
    });
  }

  const collectionId = uid();
  await db.collections.add({
    id: collectionId, brandId,
    name: { uz: "Kuzgi kolleksiya", ru: "Осенняя коллекция", en: "Autumn Collection" },
    description: { uz: "Issiq va iliq interyerlar uchun", en: "For warm interiors" },
    cover: IMG("collection-autumn", 1200, 1600),
    headline: { uz: "Kuz 2025", en: "Autumn 2025" },
    story: { uz: "Tabiiy matolar va iliq yog‘och ohanglari.", en: "Natural fabrics and warm wood tones." },
    productIds, order: 1, status: "active",
  });

  const catalogId = uid();
  await db.catalogs.add({
    id: catalogId, brandId, title: "Maison Gallery — Autumn 2025",
    description: "Asosiy katalog", cover: IMG("catalog-cover", 1200, 1600),
    slug: "maison-autumn-2025", type: "general",
    collectionIds: [collectionId], productIds, language: "uz", currency: "UZS",
    theme: "maison-gallery",
    sections: [
      { id: uid(), type: "cover", config: { title: "Maison Gallery", subtitle: "Autumn 2025" }, order: 0 },
      { id: uid(), type: "editorial-intro", config: { text: "Kolleksiya haqida qisqacha." }, order: 1 },
      { id: uid(), type: "product-grid", config: { columns: 2 }, order: 2, productBindings: productIds },
      { id: uid(), type: "back-cover", config: {}, order: 3 },
    ],
    pages: [{ id: uid(), format: "A4" }, { id: uid(), format: "A4" }],
    version: 1, status: "draft", createdAt: now, updatedAt: now,
  });

  await db.inquiries.add({
    id: uid(), ref: "INQ-2025-0001", brandId, catalogId,
    items: [{
      productId: productIds[0],
      productSnapshot: { name: products[0].n, sku: products[0].sku, currency: "UZS", images: [IMG(products[0].sku + "a")] },
      quantity: 2, unitPrice: products[0].price,
      priceSnapshot: { price: products[0].price, currency: "UZS", contactForPrice: false },
    }],
    currency: "UZS", estimatedTotal: products[0].price * 2, hasUnpriced: false,
    message: "Yetkazib berish haqida ma'lumot bering.", source: "showroom",
    status: "new", statusHistory: [{ status: "new", at: now }],
    internalNotes: [], createdAt: now, updatedAt: now,
  });

  return { catalogId, collectionId, productIds };
}

export async function ensureBrand(): Promise<string> {
  const existing = await db.brands.toArray();
  if (existing.length > 0) return existing[0].id;
  const id = uid();
  const now = Date.now();
  await db.brands.add({
    id, name: "Maison Objects", industry: "Furniture",
    currency: "UZS", languages: ["uz", "ru", "en"],
    colors: { primary: "#541C32", accent: "#B69A65" },
    description: "Premium furniture brand",
    contact: "+998 90 000 00 00", website: "https://maison.example",
    createdAt: now, updatedAt: now, status: "active",
  });
  await seedDemo(id);
  return id;
}
