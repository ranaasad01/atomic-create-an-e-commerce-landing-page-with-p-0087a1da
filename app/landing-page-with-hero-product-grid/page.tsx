"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, ShoppingCart, Heart, ArrowRight, Sparkles, Shield, Truck, RotateCcw, ChevronDown, Search, Filter } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";
import { CATEGORIES } from "@/lib/data";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge?: string;
  isNew?: boolean;
  description: string;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Wireless Noise-Cancelling Headphones",
    category: "Electronics",
    price: 249.99,
    originalPrice: 349.99,
    rating: 4.8,
    reviewCount: 2341,
    image: "https://m.media-amazon.com/images/I/61MocEgUNoL._AC_UF894,1000_QL80_.jpg",
    badge: "Best Seller",
    description: "Studio-quality sound with 40-hour battery life and adaptive ANC.",
  },
  {
    id: 2,
    name: "Minimalist Leather Watch",
    category: "Fashion",
    price: 189.00,
    rating: 4.7,
    reviewCount: 876,
    image: "https://i.etsystatic.com/31117849/r/il/07887c/3590162831/il_570xN.3590162831_mr5g.jpg",
    isNew: true,
    description: "Swiss movement, genuine leather strap, sapphire crystal glass.",
  },
  {
    id: 3,
    name: "Ceramic Pour-Over Coffee Set",
    category: "Home & Living",
    price: 64.95,
    originalPrice: 89.95,
    rating: 4.9,
    reviewCount: 1120,
    image: "https://m.media-amazon.com/images/I/7159+ELcEOL._AC_UF894,1000_QL80_.jpg",
    badge: "Sale",
    description: "Handcrafted ceramic dripper with matching carafe and filters.",
  },
  {
    id: 4,
    name: "Vitamin C Brightening Serum",
    category: "Beauty",
    price: 48.00,
    rating: 4.6,
    reviewCount: 3204,
    image: "https://m.media-amazon.com/images/I/71cFGPWHYoL._AC_UF1000,1000_QL80_.jpg",
    isNew: true,
    description: "20% stabilized Vitamin C with hyaluronic acid for radiant skin.",
  },
  {
    id: 5,
    name: "Ultralight Running Shoes",
    category: "Sports",
    price: 134.99,
    originalPrice: 159.99,
    rating: 4.7,
    reviewCount: 987,
    image: "https://cdn.runrepeat.com/storage/gallery/buying_guide_primary/64/best-lightweight-running-shoes-001-22300149-main.jpg",
    badge: "Sale",
    description: "Carbon-fiber plate, responsive foam, breathable mesh upper.",
  },
  {
    id: 6,
    name: "Smart Home Hub",
    category: "Electronics",
    price: 99.00,
    rating: 4.5,
    reviewCount: 654,
    image: "https://m.media-amazon.com/images/I/61tMoVGYglL.jpg",
    description: "Control all your smart devices from one elegant touchscreen hub.",
  },
  {
    id: 7,
    name: "Linen Oversized Blazer",
    category: "Fashion",
    price: 145.00,
    rating: 4.8,
    reviewCount: 432,
    image: "/images/linen-oversized-blazer.jpg",
    isNew: true,
    description: "Relaxed-fit Italian linen, unstructured silhouette, two-button.",
  },
  {
    id: 8,
    name: "Bamboo Diffuser & Essential Oils",
    category: "Home & Living",
    price: 55.00,
    originalPrice: 72.00,
    rating: 4.9,
    reviewCount: 1876,
    image: "/images/bamboo-diffuser-essential-oils.jpg",
    badge: "Best Seller",
    description: "Ultrasonic diffuser with 7 LED colors and 6 premium oil blends.",
  },
];

const PERKS = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On all orders over $75. Express options available.",
  },
  {
    icon: Shield,
    title: "Secure Payments",
    description: "256-bit SSL encryption on every transaction.",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "30-day hassle-free returns, no questions asked.",
  },
  {
    icon: Sparkles,
    title: "Curated Quality",
    description: "Every product hand-picked by our expert team.",
  },
];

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
        {rating.toFixed(1)} ({count.toLocaleString()})
      </span>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const discount =
    product.originalPrice
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  return (
    <motion.div
      variants={scaleIn}
      whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 transition-shadow duration-300 flex flex-col"
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-slate-50 aspect-[4/3]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop";
          }}
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                product.badge === "Sale"
                  ? "bg-rose-500 text-white"
                  : product.badge === "Best Seller"
                  ? "bg-amber-500 text-white"
                  : "bg-indigo-600 text-white"
              }`}
            >
              {product.badge}
            </span>
          )}
          {product.isNew && (
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500 text-white">
              New
            </span>
          )}
          {discount && (
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-900 text-white">
              -{discount}%
            </span>
          )}
        </div>
        {/* Wishlist */}
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => setWishlisted((w) => !w)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:bg-white transition-colors"
          aria-label="Add to wishlist"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              wishlisted ? "fill-rose-500 text-rose-500" : "text-slate-400"
            }`}
          />
        </motion.button>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs font-medium text-indigo-600 uppercase tracking-wide mb-1">
          {product.category}
        </span>
        <h3 className="text-sm font-semibold text-slate-900 leading-snug mb-1 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-xs text-slate-500 mb-3 line-clamp-2 flex-1">
          {product.description}
        </p>
        <StarRating rating={product.rating} count={product.reviewCount} />

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-bold text-slate-900">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-slate-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl transition-all duration-200 ${
              added
                ? "bg-emerald-500 text-white"
                : "bg-indigo-600 hover:bg-indigo-700 text-white"
            }`}
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            {added ? "Added!" : "Add to Cart"}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default function LandingPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = PRODUCTS.filter((p) => {
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    const matchesSearch =
      searchQuery.trim() === "" ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-slate-50">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-900 pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-violet-500/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto">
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
                New Summer Collection — Up to 40% Off
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6"
              >
                Discover Products
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-violet-300">
                  You'll Love
                </span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-lg text-indigo-200 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed"
              >
                Premium products curated by experts — from cutting-edge electronics to
                timeless fashion. Free shipping on orders over $75.
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
              >
                <motion.a
                  href="#products"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-indigo-700 font-semibold rounded-xl hover:bg-indigo-50 transition-colors shadow-lg"
                >
                  Shop Now <ArrowRight className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href="#products"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-indigo-500/20 border border-indigo-400/40 text-white font-semibold rounded-xl hover:bg-indigo-500/30 transition-colors"
                >
                  View Sale Items
                </motion.a>
              </motion.div>

              {/* Stats */}
              <motion.div
                variants={fadeInUp}
                className="flex items-center gap-8 mt-10 justify-center lg:justify-start"
              >
                {[
                  { value: "50K+", label: "Happy Customers" },
                  { value: "1,200+", label: "Products" },
                  { value: "4.9★", label: "Avg. Rating" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center lg:text-left">
                    <div className="text-2xl font-extrabold text-white">{stat.value}</div>
                    <div className="text-xs text-indigo-300 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right — featured product cards preview */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="hidden lg:grid grid-cols-2 gap-4"
            >
              {PRODUCTS.slice(0, 4).map((product, i) => (
                <motion.div
                  key={product.id}
                  variants={scaleIn}
                  custom={i}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl overflow-hidden"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover opacity-90"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop";
                      }}
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-white text-xs font-semibold line-clamp-1">{product.name}</p>
                    <p className="text-indigo-300 text-xs mt-0.5">${product.price.toFixed(2)}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Perks Bar ── */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={staggerContainer}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {PERKS.map((perk) => {
              const Icon = perk.icon;
              return (
                <motion.div
                  key={perk.title}
                  variants={fadeInUp}
                  className="flex items-start gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{perk.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{perk.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── Product Grid ── */}
      <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Section header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="text-center mb-10"
        >
          <motion.p variants={fadeInUp} className="text-sm font-semibold text-indigo-600 uppercase tracking-widest mb-2">
            Our Collection
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            Featured Products
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-slate-500 max-w-xl mx-auto">
            Hand-picked by our team for exceptional quality, style, and value. Updated weekly with new arrivals.
          </motion.p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeIn}
          className="flex flex-col sm:flex-row gap-4 mb-8"
        >
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products…"
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Category pills */}
          <div className="flex items-center gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600"
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <motion.div
            key={activeCategory + searchQuery}
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Search className="w-7 h-7 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-700 mb-1">No products found</h3>
            <p className="text-slate-500 text-sm">Try a different category or search term.</p>
            <button
              onClick={() => { setActiveCategory("All"); setSearchQuery(""); }}
              className="mt-4 text-sm text-indigo-600 font-medium hover:underline"
            >
              Clear filters
            </button>
          </motion.div>
        )}
      </section>

      {/* ── Promo Banner ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeInUp}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 p-10 md:p-14 text-center"
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
          </div>
          <div className="relative">
            <span className="inline-block px-4 py-1.5 bg-white/20 text-white text-xs font-semibold rounded-full uppercase tracking-widest mb-4">
              Limited Time Offer
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Get 20% Off Your First Order
            </h2>
            <p className="text-indigo-100 mb-8 max-w-md mx-auto">
              Sign up for Luminary Shop and unlock exclusive member pricing, early access to new arrivals, and free express shipping.
            </p>
            <motion.a
              href="#products"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-indigo-700 font-bold rounded-xl hover:bg-indigo-50 transition-colors shadow-xl"
            >
              Claim Your Discount <ArrowRight className="w-4 h-4" />
            </motion.a>
          </div>
        </motion.div>
      </section>

      {/* ── Testimonials ── */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="text-center mb-10"
          >
            <motion.p variants={fadeInUp} className="text-sm font-semibold text-indigo-600 uppercase tracking-widest mb-2">
              Customer Love
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl font-extrabold text-slate-900">
              What Our Shoppers Say
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                name: "Sarah M.",
                location: "New York, NY",
                review: "The headphones are absolutely incredible. Sound quality is unmatched and the noise cancellation is a game-changer for my commute.",
                rating: 5,
                product: "Wireless Headphones",
                avatar: "/images/customer-sarah-m.jpg",
              },
              {
                name: "James T.",
                location: "Austin, TX",
                review: "Ordered the leather watch and it arrived beautifully packaged. The craftsmanship is stunning — I get compliments every day.",
                rating: 5,
                product: "Minimalist Watch",
                avatar: "/images/customer-james-t.jpg",
              },
              {
                name: "Priya K.",
                location: "San Francisco, CA",
                review: "Fast shipping, gorgeous products, and the return process was effortless. Luminary Shop is my go-to for premium gifts.",
                rating: 5,
                product: "Coffee Set",
                avatar: "https://media.licdn.com/dms/image/v2/D4D03AQFjb0oGgSOYPA/profile-displayphoto-shrink_200_200/B4DZZCoiL8G8AY-/0/1744874647031?e=2147483647&v=beta&t=iz-x6HzQIMtn31vtR_7FQLb0f3k09LJMyTJzm42hHDI",
              },
            ].map((t) => (
              <motion.div
                key={t.name}
                variants={scaleIn}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-100"
              >
                <div className="flex items-center gap-0.5 mb-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed mb-4">"{t.review}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover bg-indigo-100"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.location} · {t.product}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  );
}