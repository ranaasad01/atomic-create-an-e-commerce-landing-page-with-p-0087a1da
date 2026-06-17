"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, ShoppingCart, ArrowRight, Truck, ShieldCheck, RotateCcw, Headphones, Sparkles, Heart, Eye, ChevronRight, Check } from 'lucide-react';
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";
import { CATEGORIES } from "@/lib/data";

// ─── Inline mock data ────────────────────────────────────────────────────────

const FEATURED_PRODUCTS = [
  {
    id: 1,
    name: "AuraSound Pro Headphones",
    category: "Electronics",
    price: 249,
    originalPrice: 329,
    rating: 4.9,
    reviewCount: 2341,
    image: "https://m.media-amazon.com/images/I/61MocEgUNoL._AC_UF894,1000_QL80_.jpg",
    badge: "Best Seller",
    isNew: false,
  },
  {
    id: 2,
    name: "Luminary Silk Blazer",
    category: "Fashion",
    price: 189,
    originalPrice: undefined,
    rating: 4.7,
    reviewCount: 876,
    image: "https://media.neimanmarcus.com/f_auto,q_auto:low,ar_4:5,c_fill,dpr_2.0,w_790/01/nm_5479626_100779_c",
    badge: "New",
    isNew: true,
  },
  {
    id: 3,
    name: "Zen Ceramic Diffuser",
    category: "Home & Living",
    price: 79,
    originalPrice: 99,
    rating: 4.8,
    reviewCount: 1204,
    image: "https://m.media-amazon.com/images/I/71eQ2vyquML._AC_UF894,1000_QL80_.jpg",
    badge: "Sale",
    isNew: false,
  },
  {
    id: 4,
    name: "Glow Serum Collection",
    category: "Beauty",
    price: 64,
    originalPrice: undefined,
    rating: 4.6,
    reviewCount: 3102,
    image: "https://www.boebeaute.com/cdn/shop/files/glow-serum-duo-square.png?v=1758341813&width=1417",
    badge: "Top Rated",
    isNew: false,
  },
  {
    id: 5,
    name: "TrailBlazer Running Shoes",
    category: "Sports",
    price: 139,
    originalPrice: 179,
    rating: 4.8,
    reviewCount: 987,
    image: "https://cdn.shopify.com/s/files/1/2973/0774/files/4595_4396951162-1916807-747410_xplor-2-w_front-1350x0.jpg?v=1763007969&width=1350",
    badge: "Sale",
    isNew: false,
  },
  {
    id: 6,
    name: "Obsidian Smart Watch",
    category: "Electronics",
    price: 399,
    originalPrice: undefined,
    rating: 4.9,
    reviewCount: 1567,
    image: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/afd268b3-1aab-4b98-8adb-00f1d68c3c11.jpg;maxHeight=828;maxWidth=400?format=webp",
    badge: "New",
    isNew: true,
  },
  {
    id: 7,
    name: "Linen Throw Blanket",
    category: "Home & Living",
    price: 55,
    originalPrice: 70,
    rating: 4.7,
    reviewCount: 654,
    image: "https://i.etsystatic.com/17725177/r/il/a96f8f/2359898473/il_fullxfull.2359898473_j791.jpg",
    badge: undefined,
    isNew: false,
  },
  {
    id: 8,
    name: "Matte Lip Vault Set",
    category: "Beauty",
    price: 42,
    originalPrice: undefined,
    rating: 4.5,
    reviewCount: 2210,
    image: "https://i.ebayimg.com/images/g/RVUAAOSwQbpc0cAd/s-l400.jpg",
    badge: undefined,
    isNew: true,
  },
];

const TESTIMONIALS = [
  {
    id: 1,
    name: "Sophia R.",
    location: "New York, NY",
    avatar: "https://images.squarespace-cdn.com/content/v1/55ecad93e4b097dd68b71341/1552508220117-2ENOH1V1WPO9B15U9QOK/18922208_10211298040064581_7261989867091406680_n.jpg",
    rating: 5,
    text: "Luminary Shop has completely changed how I shop online. The quality of every item I've ordered has exceeded my expectations — and the packaging is absolutely gorgeous.",
    product: "AuraSound Pro Headphones",
  },
  {
    id: 2,
    name: "Marcus T.",
    location: "Austin, TX",
    avatar: "https://yt3.googleusercontent.com/ZNbKQvIcygyt1igH4EOHWYLlw0jgoYtTBMf7mC8KE2sAuUNSHAwy8CG2CzkpTE8RlVlYqmhQnA=s900-c-k-c0x00ffffff-no-rj",
    rating: 5,
    text: "Fast shipping, beautiful products, and their customer service team went above and beyond when I had a question. This is my go-to store now.",
    product: "Obsidian Smart Watch",
  },
  {
    id: 3,
    name: "Priya K.",
    location: "San Francisco, CA",
    avatar: "https://media.licdn.com/dms/image/v2/D4D03AQFjb0oGgSOYPA/profile-displayphoto-shrink_200_200/B4DZZCoiL8G8AY-/0/1744874647031?e=2147483647&v=beta&t=iz-x6HzQIMtn31vtR_7FQLb0f3k09LJMyTJzm42hHDI",
    rating: 5,
    text: "I love how curated the selection is. Every product feels intentional and premium. The Glow Serum Collection is a staple in my routine now.",
    product: "Glow Serum Collection",
  },
];

const VALUE_PROPS = [
  {
    icon: Truck,
    title: "Free Express Shipping",
    description: "Complimentary shipping on all orders over $75. Delivered in 2–4 business days.",
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    icon: ShieldCheck,
    title: "Authenticity Guaranteed",
    description: "Every product is verified and sourced directly from trusted brand partners.",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: RotateCcw,
    title: "30-Day Easy Returns",
    description: "Not in love? Return any item within 30 days for a full, hassle-free refund.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: Headphones,
    title: "24/7 Concierge Support",
    description: "Our dedicated team is always here to help — chat, email, or phone.",
    color: "bg-rose-50 text-rose-600",
  },
];

const HERO_STATS = [
  { value: "50K+", label: "Happy Customers" },
  { value: "2,000+", label: "Curated Products" },
  { value: "4.9★", label: "Average Rating" },
  { value: "99%", label: "Satisfaction Rate" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-3.5 h-3.5 ${
              star <= Math.round(rating)
                ? "fill-amber-400 text-amber-400"
                : "fill-slate-200 text-slate-200"
            }`}
          />
        ))}
      </div>
      <span className="text-xs text-slate-500">
        {rating.toFixed(1)} ({(count ?? 0).toLocaleString()})
      </span>
    </div>
  );
}

function BadgePill({ badge }: { badge: string }) {
  const colorMap: Record<string, string> = {
    "Best Seller": "bg-indigo-100 text-indigo-700",
    New: "bg-emerald-100 text-emerald-700",
    Sale: "bg-rose-100 text-rose-700",
    "Top Rated": "bg-amber-100 text-amber-700",
  };
  const cls = colorMap[badge] ?? "bg-slate-100 text-slate-600";
  return (
    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${cls}`}>
      {badge}
    </span>
  );
}

function ProductCard({ product }: { product: (typeof FEATURED_PRODUCTS)[0] }) {
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const discount =
    product.originalPrice != null
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  return (
    <motion.div
      variants={scaleIn}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="group bg-white rounded-2xl shadow-sm hover:shadow-xl border border-slate-100 overflow-hidden flex flex-col transition-shadow duration-300"
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-slate-50 aspect-[4/3]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop";
          }}
        />
        {/* Overlay actions */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && <BadgePill badge={product.badge} />}
          {discount != null && (
            <span className="text-[10px] font-bold bg-rose-500 text-white px-2 py-0.5 rounded-full">
              -{discount}%
            </span>
          )}
        </div>
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => setWishlisted((w) => !w)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          aria-label="Wishlist"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              wishlisted ? "fill-rose-500 text-rose-500" : "text-slate-400"
            }`}
          />
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.85 }}
          className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          aria-label="Quick view"
        >
          <Eye className="w-4 h-4 text-slate-400" />
        </motion.button>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        <p className="text-xs font-medium text-indigo-500 uppercase tracking-wider">
          {product.category}
        </p>
        <h3 className="text-sm font-semibold text-slate-800 leading-snug line-clamp-2">
          {product.name}
        </h3>
        <StarRating rating={product.rating} count={product.reviewCount} />

        <div className="flex items-center gap-2 mt-auto pt-2">
          <span className="text-lg font-bold text-slate-900">
            ${product.price}
          </span>
          {product.originalPrice != null && (
            <span className="text-sm text-slate-400 line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleAddToCart}
          className={`mt-1 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
            added
              ? "bg-emerald-500 text-white"
              : "bg-indigo-600 hover:bg-indigo-500 text-white"
          }`}
        >
          {added ? (
            <>
              <Check className="w-4 h-4" /> Added!
            </>
          ) : (
            <>
              <ShoppingCart className="w-4 h-4" /> Add to Cart
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts =
    activeCategory === "All"
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <main className="min-h-screen bg-white">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-900 pt-28 pb-20 md:pt-36 md:pb-28">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-violet-500/10 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-indigo-600/5 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left copy */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="text-center lg:text-left"
            >
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                New Season Collection — Up to 40% Off
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6"
              >
                Premium Products,{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-violet-300">
                  Curated
                </span>{" "}
                for You.
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-indigo-200 text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0"
              >
                Discover thousands of hand-picked products across electronics, fashion, beauty, and more — all backed by our authenticity guarantee and free returns.
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
              >
                <motion.a
                  href="#products"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-indigo-700 font-bold rounded-xl shadow-lg hover:bg-indigo-50 transition-colors text-sm"
                >
                  Shop Now <ArrowRight className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href="#categories"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-indigo-500/20 border border-indigo-400/40 text-white font-semibold rounded-xl hover:bg-indigo-500/30 transition-colors text-sm"
                >
                  Browse Categories
                </motion.a>
              </motion.div>

              {/* Stats */}
              <motion.div
                variants={fadeInUp}
                className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4"
              >
                {HERO_STATS.map((stat) => (
                  <div key={stat.label} className="text-center lg:text-left">
                    <div className="text-2xl font-extrabold text-white">{stat.value}</div>
                    <div className="text-xs text-indigo-300 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right — hero product showcase */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={slideInRight}
              className="hidden lg:grid grid-cols-2 gap-4"
            >
              {FEATURED_PRODUCTS.slice(0, 4).map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className={`bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl overflow-hidden ${
                    i === 0 ? "col-span-2" : ""
                  }`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className={`w-full object-cover ${i === 0 ? "h-40" : "h-28"}`}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=200&fit=crop";
                    }}
                  />
                  <div className="p-3">
                    <p className="text-white text-xs font-semibold truncate">{product.name}</p>
                    <p className="text-indigo-300 text-xs">${product.price}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Value Props ── */}
      <section className="bg-slate-50 py-14 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {VALUE_PROPS.map((vp) => {
              const Icon = vp.icon;
              return (
                <motion.div
                  key={vp.title}
                  variants={fadeInUp}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-slate-100"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${vp.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-800 mb-1">{vp.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{vp.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section id="products" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.p variants={fadeInUp} className="text-indigo-600 text-sm font-semibold uppercase tracking-widest mb-2">
              Handpicked for You
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
              Featured Products
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-slate-500 max-w-xl mx-auto text-base">
              From cutting-edge electronics to timeless fashion — explore our most-loved items this season.
            </motion.p>
          </motion.div>

          {/* Category filter */}
          <motion.div
            id="categories"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeIn}
            className="flex flex-wrap justify-center gap-2 mb-10"
          >
            {CATEGORIES.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </motion.div>

          {/* Product grid */}
          <motion.div
            key={activeCategory}
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {(filteredProducts ?? []).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>

          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 text-slate-400"
            >
              <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="text-lg font-medium">No products in this category yet.</p>
            </motion.div>
          )}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mt-12"
          >
            <motion.a
              href="#"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-indigo-600 text-indigo-600 font-bold rounded-xl hover:bg-indigo-600 hover:text-white transition-all duration-200 text-sm"
            >
              View All Products <ArrowRight className="w-4 h-4" />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* ── Banner CTA ── */}
      <section className="py-6 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={scaleIn}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-700 px-8 py-14 md:px-16 text-center"
          >
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-white/5 blur-3xl" />
              <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-violet-400/10 blur-3xl" />
            </div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="relative"
            >
              <motion.p variants={fadeInUp} className="text-indigo-200 text-sm font-semibold uppercase tracking-widest mb-3">
                Limited Time Offer
              </motion.p>
              <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
                Get 20% Off Your First Order
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-indigo-200 text-base max-w-lg mx-auto mb-8">
                Sign up for Luminary Shop and unlock an exclusive welcome discount, early access to new arrivals, and members-only deals.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-5 py-3 rounded-xl bg-white/15 border border-white/30 text-white placeholder-indigo-200 text-sm focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm"
                  onChange={() => {}}
                />
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-6 py-3 bg-white text-indigo-700 font-bold rounded-xl text-sm hover:bg-indigo-50 transition-colors whitespace-nowrap shadow-lg"
                >
                  Claim Discount
                </motion.button>
              </motion.div>
              <motion.p variants={fadeInUp} className="text-indigo-300 text-xs mt-4">
                No spam, ever. Unsubscribe at any time.
              </motion.p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.p variants={fadeInUp} className="text-indigo-600 text-sm font-semibold uppercase tracking-widest mb-2">
              Real Reviews
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
              Loved by Thousands
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-slate-500 max-w-xl mx-auto">
              Don't just take our word for it — here's what our community has to say about their Luminary experience.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {TESTIMONIALS.map((t) => (
              <motion.div
                key={t.id}
                variants={fadeInUp}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col gap-4"
              >
                {/* Stars */}
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed flex-1">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover bg-slate-200"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <div>
                    <p className="text-sm font-bold text-slate-800">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.location}</p>
                  </div>
                  <div className="ml-auto">
                    <span className="text-[10px] font-medium text-indigo-500 bg-indigo-50 px-2 py-1 rounded-full">
                      Verified
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Trending Categories ── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.p variants={fadeInUp} className="text-indigo-600 text-sm font-semibold uppercase tracking-widest mb-2">
              Explore
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
              Shop by Category
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
          >
            {[
              { name: "Electronics", emoji: "🎧", color: "from-indigo-500 to-indigo-700", count: "320+ items" },
              { name: "Fashion", emoji: "👗", color: "from-rose-400 to-rose-600", count: "580+ items" },
              { name: "Home & Living", emoji: "🏡", color: "from-amber-400 to-amber-600", count: "210+ items" },
              { name: "Beauty", emoji: "✨", color: "from-pink-400 to-pink-600", count: "430+ items" },
              { name: "Sports", emoji: "🏃", color: "from-emerald-400 to-emerald-600", count: "190+ items" },
            ].map((cat) => (
              <motion.button
                key={cat.name}
                variants={scaleIn}
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setActiveCategory(cat.name);
                  document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${cat.color} p-6 text-center text-white shadow-md hover:shadow-xl transition-shadow duration-300`}
              >
                <div className="text-3xl mb-2">{cat.emoji}</div>
                <div className="font-bold text-sm">{cat.name}</div>
                <div className="text-xs opacity-80 mt-0.5">{cat.count}</div>
                <ChevronRight className="absolute bottom-3 right-3 w-4 h-4 opacity-60" />
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  );
}