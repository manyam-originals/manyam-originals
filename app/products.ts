export type Variant = {
  weight: string;
  price: number;
};

export type Product = {
  id: string;
  name: string;
  category: "Honey" | "Spices" | "Millets" | "Cashews";
  origin: string;
  harvestNote: string;
  description: string;
  badge: string;
  variants: Variant[];
};

export const PRODUCTS: Product[] = [
  {
    id: "wild-forest-honey",
    name: "Raw Wild Forest Honey",
    category: "Honey",
    origin: "Eastern Ghats & Manyam Hills",
    harvestNote: "Unheated • Unfiltered • Single-Origin",
    description:
      "Sustainably harvested by indigenous honey gatherers from deep forest rock hives. Rich in natural pollen, enzymes, and floral notes.",
    badge: "Bestseller",
    variants: [
      { weight: "250g", price: 320 },
      { weight: "500g", price: 590 },
      { weight: "1kg", price: 1100 },
    ],
  },
  {
    id: "tribal-whole-cashews",
    name: "Whole Tribal Hill Cashews (W240)",
    category: "Cashews",
    origin: "Parvathipuram Manyam & Rampachodavaram",
    harvestNote: "Rain-Fed Orchards • Naturally Sweet • Chemical-Free",
    description:
      "Large, crunchy whole cashews grown in rain-fed tribal orchards along the Manyam hills. Gently steam-processed and hand-graded to retain natural creaminess.",
    badge: "Premium Harvest",
    variants: [
      { weight: "250g", price: 290 },
      { weight: "500g", price: 560 },
      { weight: "1kg", price: 1080 },
    ],
  },
  {
    id: "hill-turmeric-powder",
    name: "High-Curcumin Forest Turmeric",
    category: "Spices",
    origin: "Araku & Chintapalli Hills",
    harvestNote: "Sun-Dried • Stone-Ground • Pesticide-Free",
    description:
      "Grown in mineral-rich forest soil without chemical fertilizers. Deep golden color with naturally high curcumin content.",
    badge: "Pure Harvest",
    variants: [
      { weight: "250g", price: 180 },
      { weight: "500g", price: 340 },
      { weight: "1kg", price: 640 },
    ],
  },
  {
    id: "tribal-black-pepper",
    name: "Shade-Grown Wild Black Pepper",
    category: "Spices",
    origin: "Manyam Tribal Valleys",
    harvestNote: "Hand-Picked • Bold Corns • Sun-Cured",
    description:
      "Aromatic, sharp, and full-bodied whole peppercorns grown under natural forest canopy shade by tribal farming collectives.",
    badge: "Limited Batch",
    variants: [
      { weight: "100g", price: 160 },
      { weight: "250g", price: 375 },
      { weight: "500g", price: 720 },
    ],
  },
  {
    id: "foxtail-millet",
    name: "Unpolished Foxtail Millet (Korralu)",
    category: "Millets",
    origin: "Rain-Fed Tribal Farms",
    harvestNote: "Unpolished • High Fiber • Nutrient-Dense",
    description:
      "Traditionally cultivated rain-fed millets gently dehusked to keep the nutrient-rich bran intact. Ideal for daily rice replacement.",
    badge: "Daily Staple",
    variants: [
      { weight: "500g", price: 95 },
      { weight: "1kg", price: 175 },
      { weight: "5kg", price: 820 },
    ],
  },
  {
    id: "finger-millet-ragi",
    name: "Hill-Grown Finger Millet (Ragi)",
    category: "Millets",
    origin: "Eastern Ghats Uplands",
    harvestNote: "Calcium-Rich • Whole Grain • Chemical-Free",
    description:
      "Naturally hardy hill ragi packed with calcium and iron. Clean, sun-dried whole grains ready for sprouting or fresh milling.",
    badge: "Farm Fresh",
    variants: [
      { weight: "500g", price: 85 },
      { weight: "1kg", price: 155 },
      { weight: "5kg", price: 730 },
    ],
  },
];
