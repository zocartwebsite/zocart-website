import React from 'react'
import Link from 'next/link'
import {
  Sparkles,
  Flame,
  ArrowRight,
  TrendingUp,
  Clock,
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  Zap,
} from 'lucide-react'
import { HeroBanner } from '@/components/storefront/hero-banner'
import { CategoryGrid } from '@/components/storefront/category-grid'
import { ProductCard } from '@/components/storefront/product-card'
import { getProducts } from '@/lib/services/products'
import { getCategories } from '@/lib/services/categories'
import { getBanners } from '@/lib/services/banners'

export default async function HomePage() {
  const [products, categories, banners] = await Promise.all([
    getProducts(),
    getCategories(),
    getBanners(),
  ])

  const flashDeals = products.filter((p) => p.discount_percentage && p.discount_percentage >= 30).slice(0, 4)
  const trendingProducts = products.filter((p) => p.is_trending).slice(0, 4)
  const newArrivals = products.filter((p) => p.is_new).slice(0, 4)

  return (
    <div className="space-y-16">
      
      {/* 1. Hero Banner Multi-Product Showcase */}
      <HeroBanner banners={banners} products={products} />

      {/* 2. Top Category Explorer */}
      <CategoryGrid categories={categories} />

      {/* 3. Flash Deals Section with Countdown Vibe */}
      <section className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-indigo-900/20 via-purple-900/10 to-zinc-900 border border-indigo-500/30 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-rose-500 text-xs font-bold uppercase tracking-wider mb-2">
              <Flame className="w-4 h-4 fill-rose-500 animate-pulse" />
              <span>Limited Stock Flash Deals</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
              Save Up To 45% This Week
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/80 dark:bg-zinc-800/80 backdrop-blur-md border border-zinc-200 dark:border-zinc-700 text-xs font-bold text-zinc-900 dark:text-white">
              <Clock className="w-4 h-4 text-indigo-500 animate-spin" />
              <span>Ends in: <strong>18h 42m 10s</strong></span>
            </div>
            <Link
              href="/products"
              className="px-4 py-2 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-md shadow-indigo-600/30"
            >
              See All
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {flashDeals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Promotional Split Banner Spotlights */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="relative overflow-hidden rounded-3xl bg-zinc-900 text-white p-8 sm:p-10 flex flex-col justify-between min-h-[340px] border border-zinc-800 group">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent" />
          
          <div className="relative z-10 space-y-3">
            <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-400/30">
              AUDIO PERFECTION
            </span>
            <h3 className="text-2xl sm:text-3xl font-black max-w-xs leading-tight">
              Studio Grade Spatial Audio
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-xs">
              Next-gen hybrid active noise cancellation with 45-hour ultra endurance battery.
            </p>
          </div>

          <div className="relative z-10 pt-6">
            <Link
              href="/categories/electronics"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-zinc-950 hover:bg-zinc-100 rounded-2xl text-xs font-bold transition-all"
            >
              <span>Explore Audio Gear</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl bg-zinc-900 text-white p-8 sm:p-10 flex flex-col justify-between min-h-[340px] border border-zinc-800 group">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent" />

          <div className="relative z-10 space-y-3">
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-400/30">
              LUXURY HOROLOGY
            </span>
            <h3 className="text-2xl sm:text-3xl font-black max-w-xs leading-tight">
              Timeless Sapphire Chronographs
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-xs">
              Hand-assembled with genuine Italian leather & Japanese mechanical accuracy.
            </p>
          </div>

          <div className="relative z-10 pt-6">
            <Link
              href="/categories/watches-jewelry"
              className="inline-flex items-center gap-2 px-6 py-3 bg-amber-400 hover:bg-amber-300 text-zinc-950 rounded-2xl text-xs font-bold transition-all"
            >
              <span>Discover Watches</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Trending Collection */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2">
              <TrendingUp className="w-4 h-4" />
              <span>Most Popular Picks</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
              Trending Right Now
            </h2>
          </div>
          <Link
            href="/products?filter=trending"
            className="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 flex items-center gap-1.5 transition-colors group"
          >
            <span>View Trending Catalog</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. New Drops / Arrivals */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Fresh Releases</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
              New Arrivals This Season
            </h2>
          </div>
          <Link
            href="/products?sort=newest"
            className="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 flex items-center gap-1.5 transition-colors group"
          >
            <span>Shop New Drops</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 7. Verified Customer Testimonials */}
      <section className="py-12 border-t border-zinc-200/80 dark:border-zinc-800">
        <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Real Customer Love
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white">
            Loved by 50,000+ Shoppers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm space-y-4">
            <div className="flex text-amber-400 gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed italic">
              &quot;The Apex ANC headphones blew me away! Noise cancellation is on par with $300 flagships, and delivery to Bengaluru was done in just 2 days.&quot;
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="w-9 h-9 rounded-full bg-indigo-100 dark:bg-indigo-900/60 font-bold text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs">
                AK
              </div>
              <div>
                <p className="text-xs font-bold text-zinc-900 dark:text-white">Ananya Kapoor</p>
                <p className="text-[10px] text-zinc-500">Verified Buyer • Bengaluru</p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm space-y-4">
            <div className="flex text-amber-400 gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed italic">
              &quot;The heavyweight hoodie is pure luxury. The 450 GSM fabric has substantial weight and retains its shape after multiple washes. 10/10 recommend.&quot;
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="w-9 h-9 rounded-full bg-emerald-100 dark:bg-emerald-900/60 font-bold text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-xs">
                VM
              </div>
              <div>
                <p className="text-xs font-bold text-zinc-900 dark:text-white">Vikram Malhotra</p>
                <p className="text-[10px] text-zinc-500">Verified Buyer • Mumbai</p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm space-y-4">
            <div className="flex text-amber-400 gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed italic">
              &quot;Ordered the Chronos Horizon watch for my anniversary. The sapphire glass and brushed steel look even better in person than on photos!&quot;
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="w-9 h-9 rounded-full bg-purple-100 dark:bg-purple-900/60 font-bold text-purple-600 dark:text-purple-400 flex items-center justify-center text-xs">
                RS
              </div>
              <div>
                <p className="text-xs font-bold text-zinc-900 dark:text-white">Rohan Sen</p>
                <p className="text-[10px] text-zinc-500">Verified Buyer • Delhi</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
