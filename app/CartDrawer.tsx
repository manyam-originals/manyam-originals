"use client";

import React, { useState } from "react";
import { supabase } from "./supabase";

export type CartItem = {
  productId: string;
  name: string;
  weight: string;
  price: number;
  quantity: number;
};

type CartDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (index: number, delta: number) => void;
  onClearCart: () => void;
};

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) return;

    setIsSubmitting(true);
    setErrorMsg("");

    const { error } = await supabase.from("orders").insert([
      {
        customer_name: customerName.trim(),
        customer_phone: customerPhone.trim(),
        customer_address: customerAddress.trim(),
        items: cart,
        total_amount: totalAmount,
      },
    ]);

    setIsSubmitting(false);

    if (error) {
      setErrorMsg("Could not save order: " + error.message);
      return;
    }

    setOrderPlaced(true);
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white h-full flex flex-col justify-between shadow-2xl overflow-y-auto">
        <div className="p-5 border-b border-stone-200 flex items-center justify-between sticky top-0 bg-white z-10">
          <h2 className="text-lg font-bold text-stone-900">Your Harvest Basket</h2>
          <button
            onClick={onClose}
            className="text-stone-500 hover:text-stone-800 text-sm font-semibold px-3 py-1 rounded-lg bg-stone-100"
          >
            Close ✕
          </button>
        </div>

        <div className="p-5 flex-1 space-y-6">
          {orderPlaced ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-3">
              <div className="text-3xl">✓</div>
              <h3 className="text-lg font-bold text-emerald-950">
                Order Confirmed & Saved!
              </h3>
              <p className="text-sm text-emerald-800">
                Thank you, <strong>{customerName}</strong>. Your order is saved in our
                database and we will confirm via WhatsApp shortly.
              </p>
              <button
                onClick={() => {
                  setOrderPlaced(false);
                  onClose();
                }}
                className="mt-2 bg-emerald-900 text-white text-sm font-semibold px-4 py-2 rounded-xl"
              >
                Continue Browsing
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="text-center py-16 space-y-2">
              <p className="text-stone-500 font-medium">Your basket is empty.</p>
              <p className="text-xs text-stone-400">
                Add wild honey, cashews, spices, or millets to place an order.
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {cart.map((item, idx) => (
                  <div
                    key={`${item.productId}-${item.weight}`}
                    className="flex items-center justify-between p-3 bg-stone-50 rounded-xl border border-stone-200"
                  >
                    <div>
                      <p className="text-sm font-bold text-stone-900">{item.name}</p>
                      <p className="text-xs text-stone-500">
                        Pack: {item.weight} • ₹{item.price} each
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateQuantity(idx, -1)}
                        className="w-7 h-7 rounded-lg bg-white border border-stone-300 font-bold text-sm"
                      >
                        -
                      </button>
                      <span className="text-sm font-semibold w-5 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(idx, 1)}
                        className="w-7 h-7 rounded-lg bg-white border border-stone-300 font-bold text-sm"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-amber-50/70 p-4 rounded-xl border border-amber-200/70 flex justify-between items-center">
                <span className="text-sm font-semibold text-stone-700">Total Payable</span>
                <span className="text-xl font-bold text-emerald-950">₹{totalAmount}</span>
              </div>

              {errorMsg && (
                <p className="text-xs font-medium text-red-600 bg-red-50 p-3 rounded-xl border border-red-200">
                  {errorMsg}
                </p>
              )}

              <form onSubmit={handleCheckoutSubmit} className="space-y-3 pt-2">
                <h3 className="text-sm font-bold text-stone-900">
                  Delivery Details (No Sign-Up Needed)
                </h3>
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-300 focus:outline-none focus:border-emerald-700"
                />
                <input
                  type="tel"
                  required
                  placeholder="Mobile / WhatsApp Number"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-300 focus:outline-none focus:border-emerald-700"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Full Delivery Address & Pin Code"
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-300 focus:outline-none focus:border-emerald-700"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-emerald-900 hover:bg-emerald-800 disabled:opacity-50 text-white font-bold py-3 rounded-xl text-sm shadow-md transition"
                >
                  {isSubmitting ? "Saving Order..." : `Place Order • ₹${totalAmount}`}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
