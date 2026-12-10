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
  { id: "electronics", label: "Electronics", emoji: "📱" },
  { id: "fashion", label: "Fashion", emoji: "👕" },
  { id: "home", label: "Home & living", emoji: "🛋️" },
  { id: "vehicles", label: "Vehicles", emoji: "🚗" },
  { id: "property", label: "Property", emoji: "🏠" },
  { id: "services", label: "Services", emoji: "🧰" },
  { id: "sports", label: "Sports", emoji: "⚽" },
  { id: "other", label: "Other", emoji: "✨" }
];