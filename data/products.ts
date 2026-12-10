import type { Product } from "@/types/product";

export const PRODUCTS: Product[] = [
  { id: "p1", title: "Wireless headphones", category: "Electronics", price: 420, city: "Ashgabat", condition: "New", emoji: "🎧", featured: true },
  { id: "p2", title: "Everyday sneakers", category: "Fashion", price: 580, city: "Ashgabat", condition: "New", emoji: "👟", featured: true },
  { id: "p3", title: "Minimal desk lamp", category: "Home", price: 190, city: "Mary", condition: "New", emoji: "💡" },
  { id: "p4", title: "City bicycle", category: "Sports", price: 1250, city: "Turkmenabat", condition: "Used", emoji: "🚲" },
  { id: "p5", title: "Leather shoulder bag", category: "Fashion", price: 360, city: "Balkanabat", condition: "New", emoji: "👜" },
  { id: "p6", title: "Smart watch", category: "Electronics", price: 890, city: "Ashgabat", condition: "Used", emoji: "⌚" }
];

export const CATEGORIES = [
  { id: "electronics", emoji: "📱", labels: { tk: "Elektronika", ru: "Электроника", en: "Electronics", tr: "Elektronik" } },
  { id: "fashion", emoji: "👕", labels: { tk: "Geýim", ru: "Одежда", en: "Fashion", tr: "Moda" } },
  { id: "home", emoji: "🛋️", labels: { tk: "Öý we ýaşaýyş", ru: "Дом и быт", en: "Home & living", tr: "Ev ve yaşam" } },
  { id: "vehicles", emoji: "🚗", labels: { tk: "Awtoulaglar", ru: "Транспорт", en: "Vehicles", tr: "Araçlar" } },
  { id: "property", emoji: "🏠", labels: { tk: "Gozgalmaýan emläk", ru: "Недвижимость", en: "Property", tr: "Emlak" } },
  { id: "jobs", emoji: "💼", labels: { tk: "Iş we boş orunlar", ru: "Работа", en: "Jobs", tr: "İş ilanları" } },
  { id: "services", emoji: "🧰", labels: { tk: "Hyzmatlar", ru: "Услуги", en: "Services", tr: "Hizmetler" } },
  { id: "business", emoji: "🏪", labels: { tk: "Dükanlar we kärhanalar", ru: "Магазины и бизнес", en: "Shops & business", tr: "Mağazalar ve işletmeler" } },
  { id: "agriculture", emoji: "🌾", labels: { tk: "Oba hojalygy", ru: "Сельское хозяйство", en: "Agriculture", tr: "Tarım" } },
  { id: "animals", emoji: "🐾", labels: { tk: "Haýwanlar", ru: "Животные", en: "Animals", tr: "Hayvanlar" } },
  { id: "sports", emoji: "⚽", labels: { tk: "Sport we dynç alyş", ru: "Спорт и отдых", en: "Sports & leisure", tr: "Spor ve eğlence" } },
  { id: "events", emoji: "🎟️", labels: { tk: "Çäreler we biletler", ru: "События и билеты", en: "Events & tickets", tr: "Etkinlikler ve biletler" } },
  { id: "transport", emoji: "🚌", labels: { tk: "Ulag we syýahat", ru: "Транспорт и поездки", en: "Transport & travel", tr: "Ulaşım ve seyahat" } },
  { id: "education", emoji: "📚", labels: { tk: "Bilim we okuw", ru: "Образование", en: "Education", tr: "Eğitim" } },
  { id: "other", emoji: "✨", labels: { tk: "Beýleki", ru: "Другое", en: "Other", tr: "Diğer" } }
] as const;
