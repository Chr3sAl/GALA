export type Language = "tk" | "ru" | "en" | "tr";

export const LANGUAGE_OPTIONS: { code: Language; label: string; nativeLabel: string }[] = [
  { code: "tk", label: "Turkmen", nativeLabel: "Türkmençe" },
  { code: "ru", label: "Russian", nativeLabel: "Русский" },
  { code: "en", label: "English", nativeLabel: "English" },
  { code: "tr", label: "Turkish", nativeLabel: "Türkçe" }
];

const translations = {
  en: {
    home: "Home", categories: "Categories", saved: "Saved", inbox: "Inbox", profile: "Profile",
    eyebrow: "YOUR MARKETPLACE", headline: "Find something\nyou’ll love.", subtitle: "Discover products, services and great local finds.",
    search: "What are you looking for?", bannerTag: "GALA MARKETPLACE", bannerTitle: "Your city.\nYour discoveries.", bannerText: "A new way to buy and sell locally.",
    explore: "Explore categories", seeAll: "See all", popular: "Popular near you", viewAll: "View all",
    noResults: "No listings match your search.", categoriesTitle: "Explore all categories", categoriesSubtitle: "Find products, services and opportunities around you.",
    discover: "DISCOVER", savedTitle: "Your saved finds", savedText: "Listings you save will appear here.",
    inboxTitle: "Your conversations", inboxText: "Messages with sellers and service providers will appear here.",
    welcome: "Welcome to GALA", signIn: "Sign in to manage your account", language: "App language",
    personal: "Personal information", listings: "My listings", orders: "Orders", settings: "Settings", help: "Help & support",
    footer: "GALA · Made for local discovery", featured: "FEATURED"
  },
  tk: {
    home: "Baş sahypa", categories: "Kategoriýalar", saved: "Saýlananlar", inbox: "Habarlar", profile: "Profil",
    eyebrow: "SIZIŇ BAZARYŇYZ", headline: "Gözleýäniňizi\ntapyň.", subtitle: "Harytlary, hyzmatlary we ýerli teklipleri tapyň.",
    search: "Näme gözleýärsiňiz?", bannerTag: "GALA BAZARY", bannerTitle: "Siziň şäheriňiz.\nTäze açyşlar.", bannerText: "Ýerli söwda etmegiň täze usuly.",
    explore: "Kategoriýalary öwreniň", seeAll: "Ählisi", popular: "Ýakyndaky meşhur harytlar", viewAll: "Ählisini gör",
    noResults: "Gözlegiňize laýyk bildiriş tapylmady.", categoriesTitle: "Ähli kategoriýalar", categoriesSubtitle: "Harytlary, hyzmatlary we mümkinçilikleri tapyň.",
    discover: "GÖZLE", savedTitle: "Saýlanan bildirişleriňiz", savedText: "Ýatda saklan bildirişleriňiz şu ýerde görkeziler.",
    inboxTitle: "Siziň gepleşikleriňiz", inboxText: "Satyjylar we hyzmat üpjün edijiler bilen hatlar şu ýerde bolar.",
    welcome: "GALA-a hoş geldiňiz", signIn: "Hasabyňyzy dolandyrmak üçin giriň", language: "Programma dili",
    personal: "Şahsy maglumatlar", listings: "Bildirişlerim", orders: "Sargytlar", settings: "Sazlamalar", help: "Kömek we goldaw",
    footer: "GALA · Ýerli açyşlar üçin", featured: "SAÝLANAN"
  },
  ru: {
    home: "Главная", categories: "Категории", saved: "Избранное", inbox: "Сообщения", profile: "Профиль",
    eyebrow: "ВАША ПЛОЩАДКА", headline: "Найдите то,\nчто вам нравится.", subtitle: "Товары, услуги и интересные предложения рядом.",
    search: "Что вы ищете?", bannerTag: "МАРКЕТПЛЕЙС GALA", bannerTitle: "Ваш город.\nВаши открытия.", bannerText: "Новый способ покупать и продавать рядом.",
    explore: "Категории", seeAll: "Все", popular: "Популярное рядом", viewAll: "Смотреть все",
    noResults: "По вашему запросу ничего не найдено.", categoriesTitle: "Все категории", categoriesSubtitle: "Находите товары, услуги и возможности рядом.",
    discover: "ОТКРЫВАЙТЕ", savedTitle: "Избранные объявления", savedText: "Сохранённые объявления появятся здесь.",
    inboxTitle: "Ваши переписки", inboxText: "Здесь появятся сообщения продавцам и исполнителям услуг.",
    welcome: "Добро пожаловать в GALA", signIn: "Войдите, чтобы управлять аккаунтом", language: "Язык приложения",
    personal: "Личные данные", listings: "Мои объявления", orders: "Заказы", settings: "Настройки", help: "Помощь и поддержка",
    footer: "GALA · Всё интересное рядом", featured: "РЕКОМЕНДУЕМ"
  },
  tr: {
    home: "Ana sayfa", categories: "Kategoriler", saved: "Kaydedilenler", inbox: "Mesajlar", profile: "Profil",
    eyebrow: "SİZİN PAZARINIZ", headline: "Seveceğiniz bir\nşey bulun.", subtitle: "Ürünleri, hizmetleri ve yakınınızdaki fırsatları keşfedin.",
    search: "Ne arıyorsunuz?", bannerTag: "GALA PAZARYERİ", bannerTitle: "Şehriniz.\nKeşifleriniz.", bannerText: "Yerel alışveriş ve satış için yeni bir yol.",
    explore: "Kategorileri keşfet", seeAll: "Tümünü gör", popular: "Yakınınızda popüler", viewAll: "Tümünü gör",
    noResults: "Aramanızla eşleşen ilan bulunamadı.", categoriesTitle: "Tüm kategoriler", categoriesSubtitle: "Yakınınızdaki ürünleri, hizmetleri ve fırsatları bulun.",
    discover: "KEŞFET", savedTitle: "Kaydettikleriniz", savedText: "Kaydettiğiniz ilanlar burada görünecek.",
    inboxTitle: "Sohbetleriniz", inboxText: "Satıcılarla ve hizmet sağlayıcılarla mesajlarınız burada görünecek.",
    welcome: "GALA'ya hoş geldiniz", signIn: "Hesabınızı yönetmek için giriş yapın", language: "Uygulama dili",
    personal: "Kişisel bilgiler", listings: "İlanlarım", orders: "Siparişler", settings: "Ayarlar", help: "Yardım ve destek",
    footer: "GALA · Yerel keşifler için", featured: "ÖNE ÇIKAN"
  }
} as const;

export type TranslationKey = keyof typeof translations.en;
export function translate(language: Language, key: TranslationKey): string {
  return translations[language][key] ?? translations.en[key];
}
