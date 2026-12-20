'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Zap,
  Star,
  ShoppingBag,
  Heart,
  Flame,
  CheckCircle2,
} from 'lucide-react'
import { Banner, Product } from '@/types'
import { INITIAL_BANNERS, INITIAL_PRODUCTS } from '@/lib/mock-data'
import { useStore } from '@/context/store-context'

interface HeroBannerProps {
  banners?: Banner[]
  products?: Product[]
}

export function HeroBanner({ banners = INITIAL_BANNERS, products = INITIAL_PRODUCTS }: HeroBannerProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const { addToCart, toggleWishlist, isInWishlist } = useStore()

  const activeBanners = banners.filter((b) => b.is_active)
  const bannerList = activeBanners.length > 0 ? activeBanners : INITIAL_BANNERS

  // Auto-slide every 6 seconds unless user pauses on hover
  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerList.length)
    }, 6500)
    return () => clearInterval(timer)
  }, [bannerList.length, isPaused])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % bannerList.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + bannerList.length) % bannerList.length)

  const activeBanner = bannerList[currentSlide] || bannerList[0]

  // Filter products for the active banner's category or fallback to top products
  const showcaseProducts = products.filter((p) => {
    if (activeBanner.featured_category) {
      return p.category_slug === activeBanner.featured_category
    }
    return p.is_featured
  }).slice(0, 2)

  const displayProducts = showcaseProducts.length > 0 ? showcaseProducts : products.slice(0, 2)

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full rounded-3xl bg-gradient-to-br from-zinc-950 via-zinc-900 to-indigo-950/70 text-white shadow-2xl border border-zinc-800/80 overflow-hidden my-3 sm:my-5"
    >
      {/* Background Ambient Aura Glows */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />

      {/* Main Container */}
      <div className="relative z-10 px-5 sm:px-8 lg:px-12 py-8 sm:py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Headline, Badge & CTAs (6 cols) */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            
            {/* Promo Tag */}
            <div className="flex items-center gap-2.5 flex-wrap">
              {activeBanner.badge_text && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 backdrop-blur-md text-indigo-300 text-[11px] sm:text-xs font-bold tracking-wide">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>{activeBanner.badge_text}</span>
                </span>
              )}

              {activeBanner.discount_tag && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-300 text-[11px] font-bold">
                  <Flame className="w-3 h-3 text-rose-400 fill-rose-400" />
                  <span>{activeBanner.discount_tag}</span>
                </span>
              )}
            </div>

            {/* Main Title & Subtitle */}
            <div className="space-y-3">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-heading font-black tracking-tight text-white leading-[1.15]">
                {activeBanner.title}
              </h1>
              <p className="text-xs sm:text-sm lg:text-base text-zinc-300 font-normal leading-relaxed max-w-lg">
                {activeBanner.subtitle}
              </p>
            </div>

            {/* Price Tag Callout */}
            {activeBanner.price_tag && (
              <div className="flex items-center gap-3 pt-1">
                <span className="text-xs text-zinc-400 font-semibold uppercase tracking-wider">
                  Special Offer:
                </span>
                <span className="px-3 py-1 rounded-xl bg-zinc-800/80 border border-zinc-700 text-amber-400 text-xs sm:text-sm font-black font-heading">
                  {activeBanner.price_tag}
                </span>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={activeBanner.link_url}
                className="px-6 sm:px-8 py-3.5 bg-gradient-to-r from-indigo-600 via-indigo-500 to-amber-500 hover:opacity-95 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-xl shadow-indigo-600/30 flex items-center gap-2 transition-all hover:scale-105"
              >
                <span>{activeBanner.button_text}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/products"
                className="px-5 sm:px-6 py-3.5 bg-zinc-800/90 hover:bg-zinc-700 text-zinc-200 hover:text-white font-semibold text-xs sm:text-sm rounded-2xl border border-zinc-700 transition-all"
              >
                View Catalog
              </Link>
            </div>

            {/* Quick Guarantees */}
            <div className="flex items-center gap-5 pt-3 text-[11px] sm:text-xs font-medium text-zinc-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                100% Genuine Brands
              </span>
              <span className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-400" />
                Express Dispatch
              </span>
            </div>

          </div>

          {/* Right Column: Dynamic Multi-Product Interactive Cards (6 cols) */}
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Featured in this Drop</span>
              </span>
              <span className="text-[10px] text-zinc-400 font-medium">
                {displayProducts.length} items showcased
              </span>
            </div>

            {/* Interactive Showcase Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {displayProducts.map((product) => {
                const isWishlisted = isInWishlist(product.id)

                return (
                  <div
                    key={product.id}
                    className="group relative flex flex-col rounded-2xl bg-zinc-900/90 border border-zinc-800 p-3 sm:p-4 transition-all duration-300 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1"
                  >
                    {/* Thumbnail Image Container */}
                    <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-zinc-800 mb-3">
                      <Link href={`/products/${product.slug}`} className="block w-full h-full">
                        <img
                          src={product.thumbnail}
                          alt={product.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>

                      {/* Discount Badge */}
                      {product.discount_percentage ? (
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-black shadow-md">
                          -{product.discount_percentage}%
                        </span>
                      ) : null}

                      {/* Wishlist Button */}
                      <button
                        onClick={(e) => {
                          e.preventDefault()
                          toggleWishlist(product.id)
                        }}
                        className={`absolute top-2 right-2 p-1.5 rounded-lg backdrop-blur-md transition-colors ${
                          isWishlisted
                            ? 'bg-rose-500 text-white'
                            : 'bg-black/60 text-zinc-300 hover:text-rose-400 hover:bg-black/80'
                        }`}
                        title="Save to Wishlist"
                      >
                        <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-white' : ''}`} />
                      </button>
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 flex flex-col justify-between space-y-2">
                      <div>
                        {/* Category & Rating */}
                        <div className="flex items-center justify-between text-[10px] text-zinc-400 mb-1">
                          <span className="capitalize text-indigo-400 font-semibold truncate max-w-[100px]">
                            {product.category_slug?.replace('-', ' ')}
                          </span>
                          <span className="flex items-center gap-1 bg-amber-500/10 text-amber-300 px-1.5 py-0.5 rounded-md font-bold">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                            {product.rating}
                          </span>
                        </div>

                        {/* Title */}
                        <Link
                          href={`/products/${product.slug}`}
                          className="block text-xs sm:text-sm font-bold text-white hover:text-indigo-400 transition-colors line-clamp-1"
                        >
                          {product.title}
                        </Link>
                      </div>

                      {/* Pricing & Quick Add */}
                      <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between gap-2">
                        <div>
                          <p className="text-xs sm:text-sm font-black text-white font-heading">
                            ₹{product.price.toLocaleString('en-IN')}
                          </p>
                          {product.original_price && (
                            <p className="text-[10px] text-zinc-500 line-through">
                              ₹{product.original_price.toLocaleString('en-IN')}
                            </p>
                          )}
                        </div>

                        <button
                          onClick={() => addToCart(product, 1)}
                          className="px-2.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold shadow-md shadow-indigo-600/30 flex items-center gap-1.5 transition-colors shrink-0"
                          title="Quick Add to Bag"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

          </div>

        </div>

        {/* Bottom Slide Navigator Bar */}
        <div className="pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-zinc-800/70 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Slide Tab Buttons */}
          <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto max-w-full pb-1">
            {bannerList.map((banner, idx) => (
              <button
                key={banner.id}
                onClick={() => setCurrentSlide(idx)}
                className={`px-3 sm:px-4 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 ${
                  idx === currentSlide
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 ring-2 ring-indigo-400/30'
                    : 'bg-zinc-800/60 hover:bg-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                <span className="text-[10px] opacity-70">0{idx + 1}</span>
                <span className="truncate max-w-[130px] sm:max-w-xs">{banner.title.split('&')[0]}</span>
              </button>
            ))}
          </div>

          {/* Carousel Arrow Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={prevSlide}
              className="w-8 h-8 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center transition-colors border border-zinc-700"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              className="w-8 h-8 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center transition-colors border border-zinc-700"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  )
}
