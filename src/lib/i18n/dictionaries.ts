export const dictionaries = {
  uz: {
    nav: { atelier: "Atelye", collections: "Kolleksiyalar", catalogs: "Kataloglar", lookbooks: "Lukbuklar", inquiries: "So‘rovlar", priceBooks: "Narx kitoblari", insights: "Tahlil", bot: "Bot Studio" },
    common: { save: "Saqlash", cancel: "Bekor", delete: "O‘chirish", edit: "Tahrir", add: "Qo‘shish", search: "Qidiruv", filter: "Filtr", export: "Eksport", preview: "Ko‘rish", compare: "Taqqoslash", favorite: "Sevimli", inquiry: "So‘rov", back: "Orqaga", loading: "Yuklanmoqda..." },
    landing: { eyebrow: "RAQAMLI KO‘RGАZMA", headline: "Mahsulotlaringiz oddiy ro‘yxatdan ko‘prog‘iga loyiq.", subhead: "KatalogBot — mahsulotlarni tashkil etish, interaktiv kataloglar va editorial lukbuklar yaratish platformasi.", ctaPrimary: "Bepul boshlash", ctaSecondary: "Namoyishni ko‘rish" },
    onboarding: { title: "Brendingizni sozlang", category: "Soha", brandName: "Brend nomi", currency: "Valyuta", categoryCreate: "Birinchi kategoriya", productCreate: "Birinchi mahsulot", collectionCreate: "Birinchi kolleksiya", template: "Shablon", finish: "Boshlash" },
    atelier: { products: "Mahsulotlar", categories: "Kategoriyalar", attributes: "Atributlar", media: "Media", newProduct: "Yangi mahsulot", sku: "SKU", price: "Narx", status: "Holat" },
    studio: { title: "Kompozitsiya studiyasi", pages: "Sahifalar", sections: "Bo‘limlar", inspector: "Inspektor", zoom: "Masshtab", undo: "Bekor", redo: "Qaytarish", autosave: "Avtosaqlash" },
    showroom: { all: "Barchasi", favorites: "Sevimlilar", compare: "Taqqoslash", inquiry: "So‘rov", details: "Batafsil", addToInquiry: "So‘rovga qo‘shish" },
    bot: { title: "Kato — Katalog yordamchisi", send: "Yuborish", typing: "Yozmoqda..." },
  },
  ru: {
    nav: { atelier: "Ателье", collections: "Коллекции", catalogs: "Каталоги", lookbooks: "Лукбуки", inquiries: "Запросы", priceBooks: "Прайс-листы", insights: "Аналитика", bot: "Bot Studio" },
    common: { save: "Сохранить", cancel: "Отмена", delete: "Удалить", edit: "Редактировать", add: "Добавить", search: "Поиск", filter: "Фильтр", export: "Экспорт", preview: "Предпросмотр", compare: "Сравнить", favorite: "Избранное", inquiry: "Запрос", back: "Назад", loading: "Загрузка..." },
    landing: { eyebrow: "ЦИФРОВОЙ ШОУРУМ", headline: "Ваши продукты достойны большего, чем простой список.", subhead: "KatalogBot — платформа для организации продуктов, создания интерактивных каталогов и редакционных лукбуков.", ctaPrimary: "Начать бесплатно", ctaSecondary: "Смотреть демо" },
    onboarding: { title: "Настройте бренд", category: "Отрасль", brandName: "Название бренда", currency: "Валюта", categoryCreate: "Первая категория", productCreate: "Первый продукт", collectionCreate: "Первая коллекция", template: "Шаблон", finish: "Начать" },
    atelier: { products: "Продукты", categories: "Категории", attributes: "Атрибуты", media: "Медиа", newProduct: "Новый продукт", sku: "Артикул", price: "Цена", status: "Статус" },
    studio: { title: "Студия композиции", pages: "Страницы", sections: "Секции", inspector: "Инспектор", zoom: "Масштаб", undo: "Отменить", redo: "Повторить", autosave: "Автосохранение" },
    showroom: { all: "Все", favorites: "Избранное", compare: "Сравнение", inquiry: "Запрос", details: "Подробнее", addToInquiry: "В запрос" },
    bot: { title: "Като — помощник каталога", send: "Отправить", typing: "Печатает..." },
  },
  en: {
    nav: { atelier: "Atelier", collections: "Collections", catalogs: "Catalogs", lookbooks: "Lookbooks", inquiries: "Inquiries", priceBooks: "Price Books", insights: "Insights", bot: "Bot Studio" },
    common: { save: "Save", cancel: "Cancel", delete: "Delete", edit: "Edit", add: "Add", search: "Search", filter: "Filter", export: "Export", preview: "Preview", compare: "Compare", favorite: "Favorite", inquiry: "Inquiry", back: "Back", loading: "Loading..." },
    landing: { eyebrow: "DIGITAL SHOWROOM", headline: "Your products deserve more than a simple list.", subhead: "KatalogBot — a platform to organize products, build interactive catalogs and editorial lookbooks.", ctaPrimary: "Start free", ctaSecondary: "See demo" },
    onboarding: { title: "Configure your brand", category: "Industry", brandName: "Brand name", currency: "Currency", categoryCreate: "First category", productCreate: "First product", collectionCreate: "First collection", template: "Template", finish: "Start" },
    atelier: { products: "Products", categories: "Categories", attributes: "Attributes", media: "Media", newProduct: "New product", sku: "SKU", price: "Price", status: "Status" },
    studio: { title: "Composition Studio", pages: "Pages", sections: "Sections", inspector: "Inspector", zoom: "Zoom", undo: "Undo", redo: "Redo", autosave: "Autosave" },
    showroom: { all: "All", favorites: "Favorites", compare: "Compare", inquiry: "Inquiry", details: "Details", addToInquiry: "Add to inquiry" },
    bot: { title: "Kato — Catalog assistant", send: "Send", typing: "Typing..." },
  },
} as const;
export type Lang = keyof typeof dictionaries;
