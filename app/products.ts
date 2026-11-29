export type Variant = {
  weight: string;
  price: number;
};

export type Product = {
  id: string;
  name: string;
  category: "Honey" | "Spices" | "Millets" | "Cashews" | "Wellness";
  origin: string;
  harvestNote: string;
  villageStory: string;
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
    villageStory:
      "Sustainably harvested by indigenous honey gatherers from deep forest rock hives. Rich in natural pollen, enzymes, and floral notes.",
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
    villageStory:
      "Grown by tribal farmers in rain-fed orchards along the Manyam hills. Hand-picked, sun-dried, and gently steam-processed to retain natural creaminess.",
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
    villageStory:
      "Cultivated by tribal farmers in the mineral-rich soils of the Eastern Ghats. Sun-dried and stone-ground to preserve natural curcumin and aroma.",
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
    villageStory:
      "Cultivated by tribal farmers under natural forest canopy shade. Hand-picked and sun-cured to retain bold flavor and aroma.",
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
    villageStory:
      "Cultivated by tribal farmers in the Manyam hills using traditional rain-fed methods. Gently dehusked to retain natural nutrients.",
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
    villageStory: "Cultivated by tribal communities in the eastern ghats, known for its resilience and nutritional value.",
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
  {
    id: "deseeded-hill-tamarind",
    name: "Deseeded Wild Hill Tamarind",
    category: "Spices",
    origin: "Rampachodavaram & Chintoor Forests",
    villageStory: "Gathered by Konda Reddi families from wild forest tamarind trees and hand-deseeded on sun-warmed granite slabs.",
    harvestNote: "Seedless • Sun-Cured • Tangy & Natural",
    description:
      "Hand-picked forest tamarind carefully deseeded and sun-cured into dense, preservative-free blocks for rich everyday curries and chutneys.",
    badge: "Kitchen Essential",
    variants: [
      { weight: "500g", price: 140 },
      { weight: "1kg", price: 260 },
      { weight: "2kg", price: 490 },
    ],
  },
  {
    id: "sun-dried-forest-amla",
    name: "Sun-Dried Wild Forest Amla Slices",
    category: "Wellness",
    origin: "Manyam Deep Forest Belt",
    villageStory: "Foraged from deep deciduous groves around Maredumilli and shade-dried to lock in natural Vitamin C.",
    harvestNote: "Vitamin-C Rich • No Added Sugar • Shade-Dried",
    description:
      "Wild Indian gooseberries gathered from forest groves, sliced and gently shade-dried to preserve natural antioxidants without sulfur or sugar.",
    badge: "Immunity",
    variants: [
      { weight: "250g", price: 150 },
      { weight: "500g", price: 280 },
      { weight: "1kg", price: 520 },
    ],
  },
  {
    id: "wild-forest-soapnuts",
    name: "Whole Wild Forest Soapnuts (Kunkudukaya)",
    category: "Wellness",
    origin: "Eastern Ghats Tribal Collectives",
    villageStory: "Harvested sustainably from mature forest trees by tribal women's groups in Chintapalli.",
    harvestNote: "100% Chemical-Free • Sun-Dried • Natural Cleanser",
    description:
      "Whole sun-dried wild soapnut pods rich in natural saponins. Ideal for gentle herbal hair wash and eco-friendly home cleansing.",
    badge: "Zero-Chemical",
    variants: [
      { weight: "500g", price: 130 },
      { weight: "1kg", price: 240 },
      { weight: "2kg", price: 450 },
    ],
  },
  ];

