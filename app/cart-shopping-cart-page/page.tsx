"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, ArrowLeft, Tag, Shield, Truck, RotateCcw, Star } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";

interface CartItem {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  image: string;
  color: string;
  size?: string;
  rating: number;
  reviewCount: number;
}

const INITIAL_CART: CartItem[] = [
  {
    id: 1,
    name: "Wireless Noise-Cancelling Headphones",
    category: "Electronics",
    price: 249.99,
    originalPrice: 329.99,
    quantity: 1,
    image: "https://m.media-amazon.com/images/I/61MocEgUNoL._AC_UF894,1000_QL80_.jpg",
    color: "Midnight Black",
    rating: 4.8,
    reviewCount: 2341,
  },
  {
    id: 2,
    name: "Minimalist Leather Watch",
    category: "Fashion",
    price: 189.0,
    originalPrice: 220.0,
    quantity: 1,
    image: "https://i.etsystatic.com/31117849/r/il/07887c/3590162831/il_570xN.3590162831_mr5g.jpg",
    color: "Tan Brown",
    size: "42mm",
    rating: 4.7,
    reviewCount: 876,
  },
  {
    id: 3,
    name: "Ceramic Pour-Over Coffee Set",
    category: "Home & Living",
    price: 64.95,
    quantity: 2,
    image: "https://m.media-amazon.com/images/I/7159+ELcEOL._AC_UF894,1000_QL80_.jpg",
    color: "Matte White",
    rating: 4.9,
    reviewCount: 512,
  },
  {
    id: 4,
    name: "Organic Vitamin C Serum",
    category: "Beauty",
    price: 42.0,
    originalPrice: 55.0,
    quantity: 1,
    image: "https://m.media-amazon.com/images/I/615YQQ63jfL._SL1500_.jpg",
    color: "30ml Bottle",
    rating: 4.6,
    reviewCount: 1203,
  },
];

const SUGGESTED: { id: number; name: string; price: number; image: string; rating: number }[] = [
  { id: 10, name: "Bamboo Desk Organizer", price: 34.99, image: "https://meedenart.com/cdn/shop/files/1-07_a24e45f6-ae9b-4b15-b218-cc80ca127696_1600x.png?v=1732685200", rating: 4.5 },
  { id: 11, name: "Merino Wool Beanie", price: 28.0, image: "https://meedenart.com/cdn/shop/files/1-07_a24e45f6-ae9b-4b15-b218-cc80ca127696_1600x.png?v=1732685200", rating: 4.7 },
  { id: 12, name: "Portable Bluetooth Speaker", price: 79.99, image: "https://meedenart.com/cdn/shop/files/1-07_a24e45f6-ae9b-4b15-b218-cc80ca127696_1600x.png?v=1732685200", rating: 4.8 },
  { id: 13, name: "Linen Throw Pillow Cover", price: 22.5, image: "https://www.gigipip.com/cdn/shop/files/beanies-burgundy-gigi-merino-wool-beanie-41548091490435.jpg?v=1760644226", rating: 4.6 },
];

const PROMO_CODES: Record<string, number> = {
  LUMINARY10: 10,
  SAVE20: 20,
  WELCOME15: 15,
};

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>(INITIAL_CART);
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState("");
  const [promoSuccess, setPromoSuccess] = useState("");
  const [removingId, setRemovingId] = useState<number | null>(null);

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
    setRemovingId(id);
    setTimeout(() => {
      setItems((prev) => prev.filter((item) => item.id !== id));
      setRemovingId(null);
    }, 300);
  };

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code] !== undefined) {
      setAppliedPromo(code);
      setPromoError("");
      setPromoSuccess(`"${code}" applied — ${PROMO_CODES[code]}% off!`);
    } else {
      setAppliedPromo(null);
      setPromoSuccess("");
      setPromoError("Invalid promo code. Try LUMINARY10.");
    }
  };

  const removePromo = () => {
    setAppliedPromo(null);
    setPromoInput("");
    setPromoSuccess("");
    setPromoError("");
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const savings = items.reduce(
    (sum, item) =>
      sum + ((item.originalPrice ?? item.price) - item.price) * item.quantity,
    0
  );
  const discount = appliedPromo ? (subtotal * (PROMO_CODES[appliedPromo] ?? 0)) / 100 : 0;
  const shipping = subtotal >= 75 ? 0 : 9.99;
  const total = subtotal - discount + shipping;
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <main className="min-h-screen bg-slate-50 pt-20 pb-24">
      {/* Page Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-indigo-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
            <ShoppingCart className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Your Cart
            </h1>
            <p className="text-slate-500 text-sm mt-0.5">
              {totalItems} {totalItems === 1 ? "item" : "items"} in your bag
            </p>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {items.length === 0 ? (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={scaleIn}
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
              <ShoppingCart className="w-10 h-10 text-slate-300" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Your cart is empty</h2>
            <p className="text-slate-500 mb-8 max-w-sm">
              Looks like you haven&apos;t added anything yet. Explore our curated collection and find something you love.
            </p>
            <Link href="/">
              <motion.span
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-colors"
              >
                Shop Now <ArrowRight className="w-4 h-4" />
              </motion.span>
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {/* Trust badges */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="grid grid-cols-3 gap-3 mb-2"
              >
                {[
                  { icon: Truck, label: "Free shipping over $75" },
                  { icon: RotateCcw, label: "30-day free returns" },
                  { icon: Shield, label: "Secure checkout" },
                ].map(({ icon: Icon, label }) => (
                  <motion.div
                    key={label}
                    variants={fadeInUp}
                    className="flex items-center gap-2 bg-white border border-slate-100 rounded-xl px-3 py-2.5 shadow-sm"
                  >
                    <Icon className="w-4 h-4 text-indigo-500 shrink-0" />
                    <span className="text-xs text-slate-600 font-medium leading-tight">{label}</span>
                  </motion.div>
                ))}
              </motion.div>

              {/* Items list */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="space-y-3"
              >
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      variants={fadeInUp}
                      initial="hidden"
                      animate={removingId === item.id ? { opacity: 0, x: -40 } : "visible"}
                      exit={{ opacity: 0, x: -40, transition: { duration: 0.25 } }}
                      className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
                    >
                      <div className="flex gap-4 p-4 sm:p-5">
                        {/* Image */}
                        <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src =
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='112' height='112' viewBox='0 0 112 112'%3E%3Crect width='112' height='112' fill='%23e2e8f0'/%3E%3C/svg%3E";
                            }}
                          />
                          {item.originalPrice && (
                            <div className="absolute top-1.5 left-1.5 bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md">
                              SALE
                            </div>
                          )}
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-xs font-medium text-indigo-600 uppercase tracking-wide mb-0.5">
                                {item.category}
                              </p>
                              <h3 className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                                {item.name}
                              </h3>
                              <div className="flex items-center gap-1 mt-1">
                                <div className="flex">
                                  {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`w-3 h-3 ${
                                        i < Math.floor(item.rating)
                                          ? "text-amber-400 fill-amber-400"
                                          : "text-slate-200 fill-slate-200"
                                      }`}
                                    />
                                  ))}
                                </div>
                                <span className="text-xs text-slate-400">
                                  ({(item.reviewCount ?? 0).toLocaleString()})
                                </span>
                              </div>
                              <div className="flex flex-wrap gap-2 mt-2">
                                <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                                  {item.color}
                                </span>
                                {item.size && (
                                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                                    {item.size}
                                  </span>
                                )}
                              </div>
                            </div>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => removeItem(item.id)}
                              className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors shrink-0"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </motion.button>
                          </div>

                          {/* Price + Quantity */}
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center gap-1.5">
                              <span className="text-base sm:text-lg font-bold text-slate-900">
                                ${(item.price * item.quantity).toFixed(2)}
                              </span>
                              {item.originalPrice && (
                                <span className="text-xs text-slate-400 line-through">
                                  ${(item.originalPrice * item.quantity).toFixed(2)}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1">
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => updateQuantity(item.id, -1)}
                                className="w-7 h-7 flex items-center justify-center rounded-lg bg-white shadow-sm text-slate-700 hover:text-indigo-600 transition-colors"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </motion.button>
                              <span className="w-7 text-center text-sm font-semibold text-slate-900">
                                {item.quantity}
                              </span>
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => updateQuantity(item.id, 1)}
                                className="w-7 h-7 flex items-center justify-center rounded-lg bg-white shadow-sm text-slate-700 hover:text-indigo-600 transition-colors"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </motion.button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* You may also like */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeInUp}
                className="mt-8"
              >
                <h2 className="text-lg font-bold text-slate-900 mb-4">You may also like</h2>
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="grid grid-cols-2 sm:grid-cols-4 gap-3"
                >
                  {SUGGESTED.map((product) => (
                    <motion.div
                      key={product.id}
                      variants={scaleIn}
                      whileHover={{ y: -4, boxShadow: "0 12px 32px rgba(0,0,0,0.10)" }}
                      className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden cursor-pointer group"
                    >
                      <div className="aspect-square bg-slate-100 overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%23e2e8f0'/%3E%3C/svg%3E";
                          }}
                        />
                      </div>
                      <div className="p-3">
                        <p className="text-xs font-semibold text-slate-800 leading-snug line-clamp-2 mb-1">
                          {product.name}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-indigo-600">
                            ${product.price.toFixed(2)}
                          </span>
                          <div className="flex items-center gap-0.5">
                            <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                            <span className="text-xs text-slate-500">{product.rating}</span>
                          </div>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          className="mt-2 w-full text-xs font-semibold py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg transition-colors"
                        >
                          Add to Cart
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </div>

            {/* Order Summary */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="lg:col-span-1 space-y-4 lg:sticky lg:top-24"
            >
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-5">Order Summary</h2>

                {/* Promo Code */}
                <div className="mb-5">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Promo Code
                  </label>
                  {appliedPromo ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center justify-between bg-green-50 border border-green-200 rounded-xl px-4 py-2.5"
                    >
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-semibold text-green-700">{appliedPromo}</span>
                        <span className="text-xs text-green-600">
                          −{PROMO_CODES[appliedPromo]}% off
                        </span>
                      </div>
                      <button
                        onClick={removePromo}
                        className="text-green-500 hover:text-green-700 transition-colors"
                        aria-label="Remove promo"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </motion.div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && applyPromo()}
                        placeholder="e.g. LUMINARY10"
                        className="flex-1 px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all placeholder-slate-400"
                      />
                      <motion.button
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={applyPromo}
                        className="px-4 py-2.5 bg-slate-900 hover:bg-slate-700 text-white text-sm font-semibold rounded-xl transition-colors"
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
                        className="text-xs text-rose-500 mt-1.5"
                      >
                        {promoError}
                      </motion.p>
                    )}
                    {promoSuccess && !appliedPromo && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-xs text-green-600 mt-1.5"
                      >
                        {promoSuccess}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Line items */}
                <div className="space-y-3 text-sm border-t border-slate-100 pt-5">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal ({totalItems} items)</span>
                    <span className="font-medium text-slate-900">${subtotal.toFixed(2)}</span>
                  </div>
                  {savings > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Item savings</span>
                      <span className="font-medium">−${savings.toFixed(2)}</span>
                    </div>
                  )}
                  {discount > 0 && (
                    <div className="flex justify-between text-indigo-600">
                      <span>Promo ({appliedPromo})</span>
                      <span className="font-medium">−${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-600">
                    <span>Shipping</span>
                    <span className={`font-medium ${shipping === 0 ? "text-green-600" : "text-slate-900"}`}>
                      {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-slate-400">
                      Add ${(75 - subtotal).toFixed(2)} more for free shipping
                    </p>
                  )}
                  <div className="border-t border-slate-100 pt-3 flex justify-between">
                    <span className="font-bold text-slate-900 text-base">Total</span>
                    <span className="font-bold text-slate-900 text-base">${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* CTA */}
                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: "0 8px 24px rgba(99,102,241,0.35)" }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-5 w-full flex items-center justify-center gap-2 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-colors text-sm"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </motion.button>

                <p className="text-center text-xs text-slate-400 mt-3 flex items-center justify-center gap-1">
                  <Shield className="w-3.5 h-3.5" /> Secured by 256-bit SSL encryption
                </p>

                {/* Payment icons */}
                <div className="flex items-center justify-center gap-2 mt-4">
                  {["Visa", "MC", "Amex", "PayPal", "Apple"].map((brand) => (
                    <div
                      key={brand}
                      className="px-2 py-1 bg-slate-100 rounded text-[10px] font-semibold text-slate-500"
                    >
                      {brand}
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery estimate */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 flex items-start gap-3"
              >
                <Truck className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-indigo-800">Estimated Delivery</p>
                  <p className="text-xs text-indigo-600 mt-0.5">
                    Standard: 5–7 business days · Express: 2–3 days available at checkout
                  </p>
                </div>
              </motion.div>

              {/* Returns */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-start gap-3"
              >
                <RotateCcw className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-slate-800">Free 30-Day Returns</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Not happy? Return any item within 30 days for a full refund, no questions asked.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        )}
      </div>
    </main>
  );
}