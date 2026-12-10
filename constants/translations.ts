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
    footer: "GALA · Made for local discovery", featured: "FEATURED",
    travelTab: "Travel", taxiTab: "Taxi", exploreTab: "Explore", homeEyebrow: "YOUR EVERYDAY SUPER APP", homeHeadline: "One app. More of life.", homeSubtitle: "Travel, ride, shop and discover services across Turkmenistan.", welcomeTag: "WELCOME TO GALA", homeBannerTitle: "Your city. Your world.", homeBannerText: "Everything you need, connected in one place.", exploreServices: "Explore GALA", servicesCount: "6 services", demoLabel: "DEMO",
    travelTitle: "Travel across borders and cities", travelSubtitle: "Explore flights, trains and places to stay.", flights: "Flights", flightsDescription: "Domestic and international flight search and booking.", trains: "Trains", trainsDescription: "Rail routes, schedules and seat reservations.", hotels: "Hotels", hotelsDescription: "Find accommodation for your next trip.", taxiTitle: "Move around with GALA", taxiSubtitle: "A ride for passengers and an opportunity for drivers.", ride: "Book a ride", rideDescription: "Request a local taxi and follow the ride status.", driver: "Drive with GALA", driverDescription: "Apply to become an independent GALA driver.", exploreTitle: "Discover more in your city", exploreSubtitle: "Shop, find local opportunities and connect with businesses.", marketplace: "Marketplace", marketplaceDescription: "Browse products and local stores.", classifieds: "Classifieds", classifiedsDescription: "Explore cars, property, jobs and community listings.", businessDirectory: "Business directory", businessDescription: "Discover local companies, shops and venues.", localServices: "Local services", servicesDescription: "Find repair, beauty, education and other services.", advertising: "Business advertising", advertisingDescription: "Promote a business or featured listing.", previewNote: "Demo preview: these screens use sample content. Live bookings, payments and driver dispatch are not connected yet.",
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
    footer: "GALA · Ýerli açyşlar üçin", featured: "SAÝLANAN",
    travelTab: "Syýahat", taxiTab: "Taksi", exploreTab: "Gözleg", homeEyebrow: "GÜNDELIK SUPER PROGRAMMAŇYZ", homeHeadline: "Bir programma. Durmuşyň köp tarapy.", homeSubtitle: "Türkmenistanda syýahat ediň, taksi çagyryň, söwda ediň we hyzmatlary tapyň.", welcomeTag: "GALA-A HOŞ GELDIŇIZ", homeBannerTitle: "Siziň şäheriňiz. Siziň dünýäňiz.", homeBannerText: "Size gerek zatlaryň hemmesi bir ýerde.", exploreServices: "GALA hyzmatlary", servicesCount: "6 hyzmat", demoLabel: "SYNAG",
    travelTitle: "Şäherleriň we ýurtlaryň arasynda syýahat", travelSubtitle: "Uçar, otly we myhmanhana hyzmatlaryny öwreniň.", flights: "Uçar gatnawlary", flightsDescription: "Ýerli we halkara uçar gatnawlaryny gözläň.", trains: "Otlylar", trainsDescription: "Demir ýol ugurlary, wagtlary we ýer bronlamak.", hotels: "Myhmanhanalar", hotelsDescription: "Syýahatyňyz üçin ýaşaýyş ýerini tapyň.", taxiTitle: "GALA bilen hereket ediň", taxiSubtitle: "Ýolagçylar üçin taksi, sürüjiler üçin mümkinçilik.", ride: "Taksi sargyt etmek", rideDescription: "Ýerli taksi soraň we syýahatyň ýagdaýyny görüň.", driver: "GALA bilen sürüji boluň", driverDescription: "Garaşsyz GALA sürüjisi bolmak üçin ýüz tutuň.", exploreTitle: "Şäheriňizde has köp zady açyň", exploreSubtitle: "Söwda ediň, bildirişleri we ýerli kärhanalary tapyň.", marketplace: "Söwda bazary", marketplaceDescription: "Harytlary we ýerli dükanlary gözden geçiriň.", classifieds: "Bildirişler", classifiedsDescription: "Awtoulag, emläk, iş we beýleki bildirişler.", businessDirectory: "Kärhanalar katalogy", businessDescription: "Ýerli kärhanalary, dükanlary we ýerleri tapyň.", localServices: "Ýerli hyzmatlar", servicesDescription: "Bejeriş, gözellik, okuw we beýleki hyzmatlar.", advertising: "Biznes mahabaty", advertisingDescription: "Kärhanaňyzy ýa-da bildirişiňizi mahabatlandyryň.", previewNote: "Synag görnüşi: bu sahypalarda nusgalyk maglumatlar ulanylýar. Hakyky bronlamak, tölegler we taksi hyzmaty entek birikdirilmedi.",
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
    footer: "GALA · Всё интересное рядом", featured: "РЕКОМЕНДУЕМ",
    travelTab: "Поездки", taxiTab: "Такси", exploreTab: "Обзор", homeEyebrow: "ВАШЕ СУПЕРПРИЛОЖЕНИЕ НА КАЖДЫЙ ДЕНЬ", homeHeadline: "Одно приложение. Больше возможностей.", homeSubtitle: "Путешествуйте, заказывайте такси, покупайте и находите услуги в Туркменистане.", welcomeTag: "ДОБРО ПОЖАЛОВАТЬ В GALA", homeBannerTitle: "Ваш город. Ваш мир.", homeBannerText: "Всё необходимое собрано в одном месте.", exploreServices: "Сервисы GALA", servicesCount: "6 сервисов", demoLabel: "ДЕМО",
    travelTitle: "Путешествуйте между городами и странами", travelSubtitle: "Авиабилеты, поезда и места для проживания.", flights: "Авиабилеты", flightsDescription: "Поиск внутренних и международных рейсов.", trains: "Поезда", trainsDescription: "Железнодорожные маршруты, расписание и места.", hotels: "Отели", hotelsDescription: "Найдите жильё для следующей поездки.", taxiTitle: "Передвигайтесь с GALA", taxiSubtitle: "Поездки для пассажиров и возможности для водителей.", ride: "Заказать поездку", rideDescription: "Закажите такси и следите за статусом поездки.", driver: "Работать водителем GALA", driverDescription: "Подайте заявку на регистрацию независимого водителя.", exploreTitle: "Откройте больше в своём городе", exploreSubtitle: "Покупайте, находите объявления и местные компании.", marketplace: "Маркетплейс", marketplaceDescription: "Товары и местные магазины.", classifieds: "Объявления", classifiedsDescription: "Автомобили, недвижимость, работа и другое.", businessDirectory: "Каталог компаний", businessDescription: "Местные компании, магазины и заведения.", localServices: "Местные услуги", servicesDescription: "Ремонт, красота, обучение и другие услуги.", advertising: "Реклама для бизнеса", advertisingDescription: "Продвигайте компанию или объявление.", previewNote: "Демо-версия: используются примеры данных. Реальное бронирование, платежи и диспетчеризация такси пока не подключены.",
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
    footer: "GALA · Yerel keşifler için", featured: "ÖNE ÇIKAN",
    travelTab: "Seyahat", taxiTab: "Taksi", exploreTab: "Keşfet", homeEyebrow: "GÜNLÜK SÜPER UYGULAMANIZ", homeHeadline: "Tek uygulama. Daha fazla yaşam.", homeSubtitle: "Türkmenistan genelinde seyahat edin, taksi çağırın, alışveriş yapın ve hizmetleri keşfedin.", welcomeTag: "GALA’YA HOŞ GELDİNİZ", homeBannerTitle: "Şehriniz. Dünyanız.", homeBannerText: "İhtiyacınız olan her şey tek bir yerde.", exploreServices: "GALA’yı keşfedin", servicesCount: "6 hizmet", demoLabel: "DEMO",
    travelTitle: "Şehirler ve ülkeler arasında seyahat", travelSubtitle: "Uçuşları, trenleri ve konaklama yerlerini keşfedin.", flights: "Uçuşlar", flightsDescription: "Yurt içi ve uluslararası uçuş arama ve rezervasyonu.", trains: "Trenler", trainsDescription: "Demiryolu rotaları, saatleri ve koltuk rezervasyonu.", hotels: "Oteller", hotelsDescription: "Bir sonraki seyahatiniz için konaklama bulun.", taxiTitle: "GALA ile yolculuk yapın", taxiSubtitle: "Yolcular için ulaşım, sürücüler için fırsat.", ride: "Araç çağır", rideDescription: "Taksi isteyin ve yolculuk durumunu takip edin.", driver: "GALA sürücüsü olun", driverDescription: "Bağımsız GALA sürücüsü olmak için başvurun.", exploreTitle: "Şehrinizde daha fazlasını keşfedin", exploreSubtitle: "Alışveriş yapın, ilanları ve yerel işletmeleri bulun.", marketplace: "Pazaryeri", marketplaceDescription: "Ürünlere ve yerel mağazalara göz atın.", classifieds: "İlanlar", classifiedsDescription: "Araç, emlak, iş ve topluluk ilanları.", businessDirectory: "İşletme rehberi", businessDescription: "Yerel şirketleri, mağazaları ve mekânları keşfedin.", localServices: "Yerel hizmetler", servicesDescription: "Tamir, güzellik, eğitim ve diğer hizmetleri bulun.", advertising: "İşletme reklamları", advertisingDescription: "İşletmenizi veya öne çıkan ilanınızı tanıtın.", previewNote: "Demo önizleme: örnek içerik kullanılır. Gerçek rezervasyonlar, ödemeler ve taksi yönlendirmesi henüz bağlı değil.",
  }
} as const;

export type TranslationKey = keyof typeof translations.en;
export function translate(language: Language, key: TranslationKey): string {
  return translations[language][key] ?? translations.en[key];
}
