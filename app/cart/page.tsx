"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight, Tag, Truck, Shield, ChevronRight, Sparkles } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";

interface CartItem {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  color: string;
  size: string;
  quantity: number;
}

const INITIAL_CART_ITEMS: CartItem[] = [
  {
    id: 1,
    name: "Wireless Noise-Cancelling Headphones",
    category: "Electronics",
    price: 249.99,
    originalPrice: 329.99,
    image: "https://m.media-amazon.com/images/I/61MocEgUNoL._AC_UF894,1000_QL80_.jpg",
    color: "Midnight Black",
    size: "One Size",
    quantity: 1,
  },
  {
    id: 2,
    name: "Minimalist Leather Watch",
    category: "Fashion",
    price: 189.00,
    originalPrice: 220.00,
    image: "https://i.etsystatic.com/31117849/r/il/07887c/3590162831/il_570xN.3590162831_mr5g.jpg",
    color: "Tan Brown",
    size: "42mm",
    quantity: 1,
  },
  {
    id: 3,
    name: "Aromatherapy Diffuser Set",
    category: "Home & Living",
    price: 64.95,
    image: "https://m.media-amazon.com/images/I/71nZ9I+OmbL.jpg",
    color: "White",
    size: "300ml",
    quantity: 2,
  },
];

const PROMO_CODES: Record<string, number> = {
  LUMINARY10: 0.10,
  SAVE20: 0.20,
  WELCOME15: 0.15,
};

function formatPrice(value: number): string {
  return (value ?? 0).toFixed(2);
}

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>(INITIAL_CART_ITEMS);
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState("");
  const [promoSuccess, setPromoSuccess] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("luminary-cart");
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as CartItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setItems(parsed);
        }
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("luminary-cart", JSON.stringify(items));
    window.dispatchEvent(new Event("cart-updated"));
  }, [items]);

  const updateQuantity = (id: number, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const applyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (!code) {
      setPromoError("Please enter a promo code.");
      setPromoSuccess("");
      return;
    }
    if (PROMO_CODES[code] !== undefined) {
      setAppliedPromo(code);
      setPromoError("");
      setPromoSuccess(`Code "${code}" applied — ${Math.round((PROMO_CODES[code] ?? 0) * 100)}% off!`);
    } else {
      setPromoError("Invalid promo code. Try LUMINARY10.");
      setPromoSuccess("");
      setAppliedPromo(null);
    }
  };

  const removePromo = () => {
    setAppliedPromo(null);
    setPromoCode("");
    setPromoError("");
    setPromoSuccess("");
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountRate = appliedPromo ? (PROMO_CODES[appliedPromo] ?? 0) : 0;
  const discountAmount = subtotal * discountRate;
  const shipping = subtotal >= 150 ? 0 : 9.99;
  const total = subtotal - discountAmount + shipping;
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const isEmpty = items.length === 0;

  return (
    <main className="min-h-screen bg-slate-50 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <motion.nav
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="flex items-center gap-2 text-sm text-slate-500 mb-8"
        >
          <Link href="/" className="hover:text-indigo-600 transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-slate-800 font-medium">Shopping Cart</span>
        </motion.nav>

        {/* Page Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="mb-10"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Shopping Cart
          </h1>
          {!isEmpty && (
            <p className="mt-2 text-slate-500 text-base">
              {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
            </p>
          )}
        </motion.div>

        {isEmpty ? (
          /* ── Empty State ── */
          <motion.div
            initial="hidden"
            animate="visible"
            variants={scaleIn}
            className="flex flex-col items-center justify-center py-28 text-center"
          >
            <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
              <ShoppingCart className="w-10 h-10 text-indigo-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-3">Your cart is empty</h2>
            <p className="text-slate-500 max-w-sm mb-8">
              Looks like you haven&apos;t added anything yet. Explore our curated collection and find something you&apos;ll love.
            </p>
            <Link href="/">
              <motion.span
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-colors shadow-md shadow-indigo-200 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Continue Shopping
              </motion.span>
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* ── Cart Items ── */}
            <div className="lg:col-span-2 space-y-4">
              <motion.ul
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="space-y-4"
              >
                <AnimatePresence mode="popLayout">
                  {items.map((item) => (
                    <motion.li
                      key={item.id}
                      layout
                      variants={fadeInUp}
                      exit={{ opacity: 0, x: -40, transition: { duration: 0.3 } }}
                      className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sm:p-5 flex flex-col sm:flex-row gap-4"
                    >
                      {/* Product Image */}
                      <div className="w-full sm:w-28 h-40 sm:h-28 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src =
                              "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80";
                          }}
                        />
                      </div>

                      {/* Details */}
                      <div className="flex-1 flex flex-col justify-between gap-3">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="text-xs font-medium text-indigo-600 uppercase tracking-wide">
                              {item.category}
                            </span>
                            <h3 className="text-base font-semibold text-slate-900 mt-0.5 leading-snug">
                              {item.name}
                            </h3>
                            <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-500">
                              <span>Color: <span className="text-slate-700 font-medium">{item.color}</span></span>
                              <span>·</span>
                              <span>Size: <span className="text-slate-700 font-medium">{item.size}</span></span>
                            </div>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => removeItem(item.id)}
                            className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors flex-shrink-0"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </motion.button>
                        </div>

                        <div className="flex items-center justify-between">
                          {/* Quantity Stepper */}
                          <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => updateQuantity(item.id, -1)}
                              disabled={item.quantity <= 1}
                              className="w-8 h-8 flex items-center justify-center rounded-lg bg-white shadow-sm text-slate-700 hover:text-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </motion.button>
                            <span className="w-8 text-center text-sm font-semibold text-slate-800">
                              {item.quantity}
                            </span>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-8 h-8 flex items-center justify-center rounded-lg bg-white shadow-sm text-slate-700 hover:text-indigo-600 transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </motion.button>
                          </div>

                          {/* Price */}
                          <div className="text-right">
                            <div className="text-base font-bold text-slate-900">
                              ${formatPrice(item.price * item.quantity)}
                            </div>
                            {item.originalPrice != null && (
                              <div className="text-xs text-slate-400 line-through">
                                ${formatPrice(item.originalPrice * item.quantity)}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ul>

              {/* Continue Shopping */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="pt-2"
              >
                <Link href="/">
                  <motion.span
                    whileHover={{ x: -3 }}
                    className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors cursor-pointer"
                  >
                    ← Continue Shopping
                  </motion.span>
                </Link>
              </motion.div>
            </div>

            {/* ── Order Summary Sidebar ── */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="lg:col-span-1 space-y-4 lg:sticky lg:top-24"
            >
              {/* Summary Card */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-5">Order Summary</h2>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"})</span>
                    <span className="font-medium text-slate-800">${formatPrice(subtotal)}</span>
                  </div>

                  {discountAmount > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="flex justify-between text-emerald-600"
                    >
                      <span>Discount ({Math.round(discountRate * 100)}% off)</span>
                      <span className="font-medium">−${formatPrice(discountAmount)}</span>
                    </motion.div>
                  )}

                  <div className="flex justify-between text-slate-600">
                    <span className="flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5" />
                      Estimated Shipping
                    </span>
                    <span className={`font-medium ${shipping === 0 ? "text-emerald-600" : "text-slate-800"}`}>
                      {shipping === 0 ? "FREE" : `$${formatPrice(shipping)}`}
                    </span>
                  </div>

                  {shipping > 0 && (
                    <p className="text-xs text-slate-400 bg-slate-50 rounded-lg px-3 py-2">
                      Add ${formatPrice(150 - subtotal)} more for free shipping
                    </p>
                  )}

                  <div className="border-t border-slate-100 pt-3 flex justify-between">
                    <span className="font-bold text-slate-900 text-base">Total</span>
                    <span className="font-bold text-slate-900 text-base">${formatPrice(total)}</span>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="mt-5">
                  {appliedPromo ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3"
                    >
                      <div className="flex items-center gap-2 text-emerald-700 text-sm font-medium">
                        <Tag className="w-4 h-4" />
                        {appliedPromo}
                      </div>
                      <button
                        onClick={removePromo}
                        className="text-xs text-emerald-600 hover:text-red-500 transition-colors font-medium"
                      >
                        Remove
                      </button>
                    </motion.div>
                  ) : (
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="text"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && applyPromo()}
                          placeholder="Promo code"
                          className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all bg-slate-50"
                        />
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={applyPromo}
                        className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold rounded-xl transition-colors"
                      >
                        Apply
                      </motion.button>
                    </div>
                  )}
                  <AnimatePresence>
                    {promoError && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-xs text-red-500 mt-2"
                      >
                        {promoError}
                      </motion.p>
                    )}
                    {promoSuccess && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-xs text-emerald-600 mt-2 font-medium"
                      >
                        {promoSuccess}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Checkout CTA */}
                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: "0 8px 30px rgba(99,102,241,0.35)" }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-5 w-full flex items-center justify-center gap-2 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-colors shadow-lg shadow-indigo-200 text-base"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4" />
                </motion.button>

                {/* Trust badges */}
                <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-400">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Secure checkout · SSL encrypted</span>
                </div>
              </div>

              {/* Perks */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 space-y-3"
              >
                {[
                  { icon: Truck, label: "Free shipping on orders over $150" },
                  { icon: Shield, label: "30-day hassle-free returns" },
                  { icon: Tag, label: "Price match guarantee" },
                ].map(({ icon: Icon, label }) => (
                  <motion.div
                    key={label}
                    variants={fadeInUp}
                    className="flex items-center gap-3 text-sm text-slate-600"
                  >
                    <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-indigo-500" />
                    </div>
                    <span>{label}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        )}
      </div>
    </main>
  );
}