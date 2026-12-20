'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  ShieldCheck,
  RotateCcw,
  Truck,
  Headphones,
  Star,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { Banner, Product } from '@/types'
import { INITIAL_BANNERS, INITIAL_PRODUCTS } from '@/lib/mock-data'
import { useStore } from '@/context/store-context'
import { EASE_PREMIUM } from '@/components/ui/motion'

interface HeroBannerProps {
  banners?: Banner[]
  products?: Product[]
}

const TRUST_ITEMS = [
  { icon: ShieldCheck, label: 'Secure Payment' },
  { icon: RotateCcw, label: 'Easy Returns' },
  { icon: Truck, label: 'Fast Delivery' },
  { icon: Headphones, label: '24/7 Support' },
]

export function HeroBanner({
  banners = INITIAL_BANNERS,
  products = INITIAL_PRODUCTS,
}: HeroBannerProps) {
  const { addToCart } = useStore()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const featuredProducts = products.filter((p) => p.is_featured)
  const showcaseList =
    featuredProducts.length > 0 ? featuredProducts.slice(0, 4) : products.slice(0, 4)
  const activeProduct = showcaseList[activeIndex] || showcaseList[0]
  const activeBanner = banners.find((b) => b.is_active) || banners[0]

  useEffect(() => {
    if (isPaused || showcaseList.length <= 1) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % showcaseList.length)
    }, 5500)
    return () => clearInterval(timer)
  }, [isPaused, showcaseList.length])

  const prevSlide = () =>
    setActiveIndex((prev) => (prev - 1 + showcaseList.length) % showcaseList.length)
  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % showcaseList.length)

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative overflow-hidden rounded-3xl bg-[#F5F5F5] border border-black/[0.04] px-5 sm:px-10 lg:px-16 py-8 sm:py-14 lg:py-16"
    >
      {/* Subtle monochrome depth accent */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-white/70 blur-3xl" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Headline, Pill Badge, CTAs, Trust Strip */}
        <div className="lg:col-span-6 space-y-6 sm:space-y-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_PREMIUM }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-black/[0.08] text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111] shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
              NEW COLLECTION
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASE_PREMIUM }}
            className="text-3xl sm:text-5xl lg:text-[56px] font-heading font-extrabold tracking-[-0.035em] text-[#111111] leading-[1.08]"
          >
            Discover Products That Elevate Your Life
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE_PREMIUM }}
            className="text-sm sm:text-base text-[#555555] leading-relaxed max-w-lg"
          >
            {activeBanner?.subtitle ||
              'Minimalist design meets everyday utility. Explore curated electronics, fashion, footwear, home essentials, and accessories crafted to last.'}
          </motion.p>

          {/* Primary & Secondary Pill CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: EASE_PREMIUM }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#111111] hover:bg-black text-white text-sm font-semibold shadow-[0_8px_24px_rgba(0,0,0,0.16)] transition-colors"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/categories"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-[#EAEAEA] text-[#111111] border border-black/[0.08] text-sm font-semibold transition-colors"
              >
                <span>Browse Categories</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Trust Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: EASE_PREMIUM }}
            className="pt-4 border-t border-black/[0.06] grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-6 gap-y-3"
          >
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-2 text-xs font-medium text-[#444444]"
                >
                  <Icon className="w-4 h-4 text-[#111111] shrink-0" />
                  <span>{item.label}</span>
                </div>
              )
            })}
          </motion.div>
        </div>

        {/* Right Column: Clean Floating Product Visual */}
        <div className="lg:col-span-6 flex flex-col items-center lg:items-end">
          {activeProduct && (
            <div className="relative w-full max-w-[440px]">
              {/* Subtle floating wrapper */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE_PREMIUM }}
              >
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ willChange: 'transform' }}
                    className="relative"
                  >
                  <div className="relative aspect-[4/4.2] w-full rounded-3xl overflow-hidden bg-white shadow-[0_24px_60px_rgba(0,0,0,0.08)] border border-black/[0.05]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeProduct.id}
                        initial={{ opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.45, ease: EASE_PREMIUM }}
                        className="absolute inset-0"
                      >
                        <Link
                          href={`/products/${activeProduct.slug}`}
                          className="block w-full h-full"
                        >
                          <img
                            src={activeProduct.thumbnail}
                            alt={activeProduct.title}
                            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                          />
                        </Link>
                      </motion.div>
                    </AnimatePresence>

                    {/* Subtle top-left badge */}
                    {activeProduct.discount_percentage ? (
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#111111] text-white text-[11px] font-bold tracking-wide shadow-sm">
                        -{activeProduct.discount_percentage}%
                      </span>
                    ) : null}

                    {/* Clean top-right rating pill */}
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#111111] text-[11px] font-bold flex items-center gap-1 shadow-sm">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span>{activeProduct.rating}</span>
                    </div>
                  </div>

                  {/* Clean Floating Product Info Card */}
                  <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:inset-x-5 rounded-2xl bg-white/95 backdrop-blur-xl border border-black/[0.07] shadow-[0_14px_40px_rgba(0,0,0,0.09)] p-3.5 sm:p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#777777] capitalize">
                        {activeProduct.category_slug?.replace('-', ' ')}
                      </p>
                      <Link
                        href={`/products/${activeProduct.slug}`}
                        className="block text-sm font-bold text-[#111111] truncate hover:underline"
                      >
                        {activeProduct.title}
                      </Link>
                      <div className="flex items-baseline gap-2 mt-0.5">
                        <span className="text-sm font-extrabold text-[#111111]">
                          ₹{activeProduct.price.toLocaleString('en-IN')}
                        </span>
                        {activeProduct.original_price && (
                          <span className="text-xs text-[#888888] line-through">
                            ₹{activeProduct.original_price.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.94 }}
                      onClick={() => addToCart(activeProduct, 1)}
                      className="px-4 py-2.5 rounded-full bg-[#111111] hover:bg-black text-white text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>

              {/* Minimal Slide Switcher */}
              {showcaseList.length > 1 && (
                <div className="flex items-center justify-between mt-6 sm:mt-11 px-1">
                  <div className="flex items-center gap-1.5">
                    {showcaseList.map((item, idx) => (
                      <button
                        key={item.id}
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`View featured product ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          idx === activeIndex
                            ? 'w-7 bg-[#111111]'
                            : 'w-1.5 bg-black/20 hover:bg-black/40'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={prevSlide}
                      aria-label="Previous featured product"
                      className="w-8 h-8 rounded-full bg-white hover:bg-[#EAEAEA] border border-black/[0.08] text-[#111111] flex items-center justify-center transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={nextSlide}
                      aria-label="Next featured product"
                      className="w-8 h-8 rounded-full bg-white hover:bg-[#EAEAEA] border border-black/[0.08] text-[#111111] flex items-center justify-center transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
