import React from 'react'
import Link from 'next/link'
import { ArrowRight, Star, Clock } from 'lucide-react'
import { HeroBanner } from '@/components/storefront/hero-banner'
import { CategoryGrid } from '@/components/storefront/category-grid'
import { ProductCard } from '@/components/storefront/product-card'
import { Reveal, StaggerGrid, StaggerItem } from '@/components/ui/motion'
import { getProducts } from '@/lib/services/products'
import { getCategories } from '@/lib/services/categories'
import { getBanners } from '@/lib/services/banners'

export default async function HomePage() {
  const [products, categories, banners] = await Promise.all([
    getProducts(),
    getCategories(),
    getBanners(),
  ])

  const featuredProducts = products.filter((p) => p.is_featured).slice(0, 8)
  const displayFeatured = featuredProducts.length >= 4 ? featuredProducts : products.slice(0, 8)
  const flashDeals = products
    .filter((p) => p.discount_percentage && p.discount_percentage >= 30)
    .slice(0, 4)
  const newArrivals = products.filter((p) => p.is_new).slice(0, 4)

  return (
    <div className="space-y-16 sm:space-y-24 pb-8">
      {/* 1. Minimalist Hero Showcase */}
      <HeroBanner banners={banners} products={products} />

      {/* 2. Shop by Category (Bento Grid) */}
      <CategoryGrid categories={categories} />

      {/* 3. Featured Products Grid */}
      <section className="space-y-7 sm:space-y-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#777777] mb-2">
              Handpicked Essentials
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-[#111111] tracking-tight">
              Featured Products
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:opacity-70 transition-opacity group"
          >
            <span>View all products</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {displayFeatured.map((product) => (
            <StaggerItem key={product.id} className="h-full">
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* 4. Editorial Split Spotlights */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        <Reveal delay={0}>
          <Link
            href="/categories/electronics"
            className="group relative overflow-hidden rounded-3xl bg-[#111111] text-white p-8 sm:p-10 flex flex-col justify-between min-h-[340px] sm:min-h-[380px]"
          >
            <div
              className="absolute inset-0 bg-cover bg-center opacity-50 transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15" />

            <div className="relative z-10">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-[11px] font-bold uppercase tracking-wider border border-white/20">
                Audio Edit
              </span>
            </div>

            <div className="relative z-10 space-y-3 mt-auto">
              <h3 className="text-2xl sm:text-3xl font-heading font-extrabold leading-tight max-w-xs">
                Studio-Grade Spatial Sound
              </h3>
              <p className="text-xs sm:text-sm text-white/80 max-w-xs">
                Adaptive noise cancellation engineered with up to 45 hours of playback.
              </p>
              <span className="inline-flex items-center gap-2 mt-2 px-5 py-2.5 rounded-full bg-white text-[#111111] text-xs font-semibold transition-transform group-hover:translate-x-1">
                <span>Explore Audio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        </Reveal>

        <Reveal delay={0.08}>
          <Link
            href="/categories/watches-jewelry"
            className="group relative overflow-hidden rounded-3xl bg-[#F5F5F5] text-white p-8 sm:p-10 flex flex-col justify-between min-h-[340px] sm:min-h-[380px]"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

            <div className="relative z-10">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-[11px] font-bold uppercase tracking-wider border border-white/20">
                Horology
              </span>
            </div>

            <div className="relative z-10 space-y-3 mt-auto">
              <h3 className="text-2xl sm:text-3xl font-heading font-extrabold leading-tight max-w-xs">
                Timeless Sapphire Chronographs
              </h3>
              <p className="text-xs sm:text-sm text-white/80 max-w-xs">
                Brushed 316L stainless steel paired with Japanese mechanical accuracy.
              </p>
              <span className="inline-flex items-center gap-2 mt-2 px-5 py-2.5 rounded-full bg-white text-[#111111] text-xs font-semibold transition-transform group-hover:translate-x-1">
                <span>Discover Watches</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        </Reveal>
      </section>

      {/* 5. Limited Offers (Soft Neutral Surface) */}
      {flashDeals.length > 0 && (
        <section className="rounded-3xl bg-[#F5F5F5] border border-black/[0.04] p-6 sm:p-10 space-y-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#666666] mb-2">
                Limited Time Offers
              </p>
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#111111] tracking-tight">
                Save Up to 45% This Week
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-black/[0.06] text-xs font-medium text-[#111111]">
                <Clock className="w-3.5 h-3.5" />
                <span>
                  Ends in <strong>18h 42m</strong>
                </span>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#111111] hover:bg-black text-white text-xs font-semibold transition-colors"
              >
                <span>Shop Deals</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {flashDeals.map((product) => (
              <StaggerItem key={product.id} className="h-full">
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>
      )}

      {/* 6. New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="space-y-7 sm:space-y-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#777777] mb-2">
                Just Landed
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-[#111111] tracking-tight">
                New Arrivals
              </h2>
            </div>
            <Link
              href="/products?sort=newest"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:opacity-70 transition-opacity group"
            >
              <span>Explore new drops</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {newArrivals.map((product) => (
              <StaggerItem key={product.id} className="h-full">
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>
      )}

      {/* 7. Customer Testimonials */}
      <section className="space-y-8 pt-6">
        <Reveal className="text-center max-w-xl mx-auto space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#777777]">
            Verified Reviews
          </p>
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#111111] tracking-tight">
            Trusted by 50,000+ Shoppers
          </h2>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {[
            {
              initials: 'AK',
              name: 'Ananya Kapoor',
              location: 'Bengaluru',
              quote:
                'The Apex ANC headphones exceeded every expectation. Build quality feels truly flagship, and delivery took just two days.',
            },
            {
              initials: 'VM',
              name: 'Vikram Malhotra',
              location: 'Mumbai',
              quote:
                'The heavyweight hoodie fits impeccably. The 450 GSM cotton holds its structure wash after wash. Easily my favorite everyday layer.',
            },
            {
              initials: 'RS',
              name: 'Rohan Sen',
              location: 'Delhi',
              quote:
                'Ordered the Chronos Horizon watch as a gift. The brushed steel case and sapphire crystal look even more refined in person.',
            },
          ].map((review) => (
            <StaggerItem key={review.name}>
              <div className="h-full p-6 sm:p-7 rounded-3xl bg-[#F5F5F5] border border-black/[0.04] flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <div className="flex gap-0.5 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-[#222222] leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <div className="w-9 h-9 rounded-full bg-[#111111] text-white font-bold flex items-center justify-center text-xs">
                    {review.initials}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#111111]">{review.name}</p>
                    <p className="text-[11px] text-[#777777]">Verified Buyer · {review.location}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>
    </div>
  )
}
