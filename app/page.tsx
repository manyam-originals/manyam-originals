"use client";

import React, { useState } from "react";
import { PRODUCTS, Product } from "./products";
import CartDrawer, { CartItem } from "./CartDrawer";

export default function ManyamStore() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedVariants, setSelectedVariants] = useState<Record<string, number>>({
    "wild-forest-honey": 1,
    "tribal-whole-cashews": 1,
    "hill-turmeric-powder": 0,
    "tribal-black-pepper": 0,
    "foxtail-millet": 1,
    "finger-millet-ragi": 1,
  });
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const categories = ["All", "Honey", "Cashews", "Spices", "Millets", "Wellness"];
  const filteredProducts =
    selectedCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const addToCart = (product: Product) => {
    const variant = product.variants[selectedVariants[product.id] ?? 0];
    setCart((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === product.id && i.weight === variant.weight
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx].quantity += 1;
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          weight: variant.weight,
          price: variant.price,
          quantity: 1,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (index: number, delta: number) => {
    setCart((prev) => {
      const updated = [...prev];
      const newQty = updated[index].quantity + delta;
      if (newQty <= 0) updated.splice(index, 1);
      else updated[index].quantity = newQty;
      return updated;
    });
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans">
      <header className="sticky top-0 z-30 bg-emerald-950 text-amber-50 shadow-md">
        <div className="max-w-5xl mx-auto px-4 py-3.5 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-amber-300">
              Manyam Originals
            </h1>
            <p className="text-xs text-emerald-200">
              Direct Tribal Harvest • Pure & Unprocessed
            </p>
          </div>
          <button
            onClick={() => setIsCartOpen(true)}
            className="bg-amber-500 hover:bg-amber-400 text-emerald-950 font-semibold px-4 py-2 rounded-full text-sm transition flex items-center gap-2 shadow"
          >
            <span>Basket</span>
            <span className="bg-emerald-950 text-amber-300 text-xs font-bold px-2 py-0.5 rounded-full">
              {totalItems}
            </span>
          </button>
        </div>
      </header>

      <section className="bg-gradient-to-b from-emerald-900 to-emerald-800 text-white py-10 px-4">
        <div className="max-w-5xl mx-auto text-center space-y-3">
          <span className="inline-block bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-medium px-3 py-1 rounded-full">
            100% Forest & Hill Sourced
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
            Wild Honey, Hill Cashews, Forest Spices & Millets
          </h2>
          <p className="text-sm sm:text-base text-emerald-100 max-w-2xl mx-auto">
            Collected ethically by indigenous tribal communities across the Manyam hills.
            Delivered fresh to your kitchen with fair value to every harvester.
          </p>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${
                selectedCategory === cat
                  ? "bg-emerald-900 text-white shadow-sm"
                  : "bg-white text-stone-700 border border-stone-200 hover:bg-stone-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const activeIdx = selectedVariants[product.id] ?? 0;
            const activeVariant = product.variants[activeIdx];
            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="h-36 bg-amber-50 border-b border-stone-100 p-4 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <span className="bg-emerald-100 text-emerald-900 text-xs font-semibold px-2.5 py-1 rounded-full">
                        {product.category}
                      </span>
                      <span className="bg-amber-200 text-amber-950 text-xs font-semibold px-2.5 py-1 rounded-full">
                        {product.badge}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-stone-500">
                      Origin: {product.origin}
                    </p>
                  </div>

                  <div className="p-5 space-y-2">
                    <h3 className="text-lg font-bold text-stone-900 leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs font-medium text-emerald-800">
                      {product.harvestNote}
                    </p>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      {product.description}
                    </p>
                    {product.villageStory && (
                      <p className="text-xs text-emerald-950 bg-emerald-50/80 border border-emerald-200/70 rounded-xl p-2.5 leading-relaxed mt-2">
                        <strong>Village Harvest Note:</strong> {product.villageStory}
                      </p>
                    )}
                  </div>
                </div>

                <div className="p-5 pt-0 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1.5">
                      Select Pack Size
                    </label>
                    <div className="flex gap-2">
                      {product.variants.map((variant, idx) => (
                        <button
                          key={variant.weight}
                          onClick={() =>
                            setSelectedVariants((prev) => ({
                              ...prev,
                              [product.id]: idx,
                            }))
                          }
                          className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold border transition ${
                            activeIdx === idx
                              ? "border-emerald-800 bg-emerald-50 text-emerald-950"
                              : "border-stone-200 text-stone-600 hover:border-stone-300"
                          }`}
                        >
                          {variant.weight}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-stone-100">
                    <div>
                      <span className="text-xs text-stone-400 block">Price</span>
                      <span className="text-xl font-bold text-stone-900">
                        ₹{activeVariant.price}
                      </span>
                    </div>
                    <button
                      onClick={() => addToCart(product)}
                      className="bg-emerald-900 hover:bg-emerald-800 active:scale-95 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition shadow-sm"
                    >
                      + Add to Basket
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onClearCart={() => setCart([])}
      />
            <footer className="bg-emerald-950 text-emerald-100 border-t border-emerald-900 mt-16">
        <div className="max-w-5xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-amber-300">Manyam Originals</h3>
            <p className="text-xs text-emerald-200 leading-relaxed">
              Direct tribal harvest from the Eastern Ghats &amp; Manyam Hills. 100% pure,
              unprocessed wild honey, hill cashews, forest spices, millets, and botanicals.
            </p>
            <div className="pt-2 space-y-1 text-xs text-amber-200/95 font-medium">
              <p>Registered Entity: Manyam Hills Originals</p>
              <p>GSTIN: 36APAPM2974GIZU</p>
              <p>FSSAI License: Applied</p>
            </div>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-bold text-amber-300 uppercase tracking-wider text-xs">
              Shipping &amp; Purity Guarantee
            </h4>
            <ul className="space-y-1.5 text-xs text-emerald-200 leading-relaxed">
              <li>
                • <strong>Fresh Dispatch:</strong> Packed &amp; shipped within 24–48 hours of order.
              </li>
              <li>
                • <strong>Delivery Timeline:</strong> 2–4 days across Telangana &amp; AP; 4–6 days pan-India.
              </li>
              <li>
                • <strong>100% Purity &amp; Transit Guarantee:</strong> Free replacement or full refund for any transit damage or quality issue reported within 48 hours of delivery.
              </li>
              <li>
                • <strong>Privacy:</strong> Customer address and phone details are used strictly for order fulfillment.
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-bold text-amber-300 uppercase tracking-wider text-xs">
              Origin &amp; Customer Support
            </h4>
            <p className="text-xs text-emerald-200 leading-relaxed">
              <strong>Harvest Belt:</strong> Parvathipuram Manyam, Rampachodavaram &amp; Araku Hills
            </p>
            <p className="text-xs text-emerald-200">
              <strong>Registered Office:</strong> Medchal, Secunderabad, Telangana
            </p>
            <p className="text-xs text-emerald-200">
              <strong>Email:</strong>{" "}
              <a
                href="mailto:customercare@manyamoriginals.in"
                className="underline hover:text-amber-300"
              >
                customercare@manyamoriginals.in
              </a>
            </p>
            <p className="text-xs text-emerald-200">
              <strong>Phone / WhatsApp:</strong>{" "}
              <a
                href={`https://wa.me/917093181723`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-amber-300"
              >
                +91-7093181723
              </a>
            </p>
          </div>
        </div>

        <div className="border-t border-emerald-900/80 py-4 px-4 text-center text-xs text-emerald-300/80">
          © {new Date().getFullYear()} Manyam Hills Originals • All Rights Reserved
        </div>
      </footer>
    </div>
  );
}
