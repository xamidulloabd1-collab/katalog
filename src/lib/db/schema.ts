import Dexie, { type Table } from "dexie";

export interface Brand { id: string; name: string; industry: string; currency: string; languages: string[]; colors: { primary: string; accent: string }; logo?: string; cover?: string; description?: string; contact?: string; website?: string; createdAt: number; updatedAt: number; status: "active" | "archived"; }
export interface Category { id: string; brandId: string; parentId?: string; name: Record<string,string>; description?: Record<string,string>; cover?: string; order: number; active: boolean; }
export interface AttributeDef { id: string; brandId: string; key: string; label: Record<string,string>; type: "text"|"number"|"boolean"|"select"|"multiselect"|"color"|"measure"|"date"|"url"; unit?: string; options?: string[]; }
export interface Product { id: string; brandId: string; name: Record<string,string>; slug: string; sku: string; barcode?: string; categoryId?: string; shortDesc?: Record<string,string>; fullDesc?: Record<string,string>; images: string[]; video?: string; specs: Record<string,string|number>; attributeValues: Record<string, string|number|boolean|string[]>; basePrice: number; currency: string; wholesalePrice?: number; minQty?: number; availability: "available"|"limited"|"made_to_order"|"coming_soon"|"unavailable"|"discontinued"|"contact"; tags: string[]; relatedIds: string[]; seoTitle?: string; seoDesc?: string; status: "draft"|"active"|"hidden"|"archived"; createdAt: number; updatedAt: number; }
export interface Variant { id: string; productId: string; sku: string; combination: Record<string,string>; priceOverride?: number; wholesaleOverride?: number; availability?: Product["availability"]; images?: string[]; minQty?: number; disabled?: boolean; }
export interface Collection { id: string; brandId: string; name: Record<string,string>; description?: Record<string,string>; cover?: string; headline?: Record<string,string>; story?: Record<string,string>; productIds: string[]; order: number; theme?: string; status: "draft"|"active"|"archived"; rule?: { categoryId?: string; tags?: string[]; minPrice?: number; maxPrice?: number }; }
export interface CatalogSection { id: string; type: string; config: Record<string, any>; pageId?: string; order: number; productBindings?: string[]; overrides?: Record<string, any>; }
export interface CatalogPage { id: string; format: "A4"|"A5"|"A3"|"letter"|"square"|"landscape"|"custom"; widthMm?: number; heightMm?: number; }
export interface Catalog { id: string; brandId: string; title: string; description?: string; cover?: string; slug: string; type: string; collectionIds: string[]; productIds: string[]; language: string; currency: string; theme: string; sections: CatalogSection[]; pages: CatalogPage[]; version: number; status: "draft"|"preview"|"snapshot"|"archived"; createdAt: number; updatedAt: number; }
export interface CatalogSnapshot { id: string; catalogId: string; version: number; data: Catalog; createdAt: number; immutable: true; }
export interface Hotspot { id: string; x: number; y: number; productId: string; variantId?: string; label?: string; }
export interface LookbookSpread { id: string; image: string; title?: string; caption?: string; hotspots: Hotspot[]; order: number; }
export interface Lookbook { id: string; brandId: string; title: string; description?: string; spreads: LookbookSpread[]; status: "draft"|"active"|"archived"; }
export interface PriceRule { id: string; productId?: string; variantId?: string; type: "fixed"|"tier"; tiers?: { min: number; max?: number; price: number }[]; price?: number; }
export interface PriceBook { id: string; brandId: string; name: string; currency: string; effectiveFrom?: number; effectiveTo?: number; productIds: string[]; rules: PriceRule[]; status: "draft"|"active"|"archived"; }
export interface InquiryItem { productId: string; variantId?: string; productSnapshot: Pick<Product,"name"|"sku"|"currency"|"images">; variantSnapshot?: Pick<Variant,"sku"|"combination">; quantity: number; unitPrice: number | null; priceSnapshot: { price: number | null; currency: string; contactForPrice: boolean }; note?: string; }
export interface Inquiry { id: string; ref: string; brandId: string; catalogId?: string; snapshotId?: string; customerId?: string; items: InquiryItem[]; currency: string; estimatedTotal: number; hasUnpriced: boolean; message?: string; source: string; status: "new"|"review"|"clarify"|"quote"|"responded"|"accepted"|"declined"|"closed"|"archived"; statusHistory: { status: string; at: number; note?: string }[]; internalNotes: string[]; createdAt: number; updatedAt: number; idempotencyKey?: string; }
export interface Customer { id: string; name: string; company?: string; contact?: string; preferredLanguage?: string; createdAt: number; archived?: boolean; notes?: string; }
export interface MediaAsset { id: string; name: string; mime: string; size: number; blob: Blob; folder?: string; createdAt: number; }
export interface BotConfig { id: string; brandId: string; name: string; avatar?: string; welcome: Record<string,string>; menu: string[]; languages: string[]; priceVisibility: boolean; questions: string[]; }
export interface BotSession { id: string; brandId: string; state: string; context: Record<string, any>; messages: { role: "bot"|"user"; text: string; at: number; keyboard?: any }[]; updatedAt: number; }
export interface AnalyticsEvent { id?: number; brandId: string; type: string; productId?: string; collectionId?: string; catalogId?: string; metadata?: Record<string, any>; at: number; }

class KatalogDB extends Dexie {
  brands!: Table<Brand, string>;
  categories!: Table<Category, string>;
  attributeDefs!: Table<AttributeDef, string>;
  products!: Table<Product, string>;
  variants!: Table<Variant, string>;
  collections!: Table<Collection, string>;
  catalogs!: Table<Catalog, string>;
  snapshots!: Table<CatalogSnapshot, string>;
  lookbooks!: Table<Lookbook, string>;
  priceBooks!: Table<PriceBook, string>;
  inquiries!: Table<Inquiry, string>;
  customers!: Table<Customer, string>;
  media!: Table<MediaAsset, string>;
  botConfigs!: Table<BotConfig, string>;
  botSessions!: Table<BotSession, string>;
  analytics!: Table<AnalyticsEvent, number>;
  constructor() {
    super("katalogbot");
    this.version(1).stores({
      brands: "id, name, status",
      categories: "id, brandId, parentId",
      attributeDefs: "id, brandId, key",
      products: "id, brandId, categoryId, sku, status, *tags",
      variants: "id, productId, sku",
      collections: "id, brandId, status",
      catalogs: "id, brandId, status, slug",
      snapshots: "id, catalogId, version",
      lookbooks: "id, brandId",
      priceBooks: "id, brandId",
      inquiries: "id, brandId, status, ref, idempotencyKey",
      customers: "id, name",
      media: "id, name, folder",
      botConfigs: "id, brandId",
      botSessions: "id, brandId, state",
      analytics: "++id, brandId, type, productId, at",
    });
  }
}
export const db = new KatalogDB();
export const uid = () => crypto.randomUUID();
