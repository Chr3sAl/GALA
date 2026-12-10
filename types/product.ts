export type Product = {
  id: string;
  title: string;
  category: string;
  price: number;
  city: string;
  condition: "New" | "Used";
  emoji: string;
  featured?: boolean;
};