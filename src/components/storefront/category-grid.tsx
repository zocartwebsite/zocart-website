'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, Sparkles, Laptop, Shirt, Footprints, Home as HomeIcon, Watch } from 'lucide-react'
import { Category } from '@/types'

interface CategoryGridProps {
  categories: Category[]
}

const iconMap: Record<string, React.ReactNode> = {
  electronics: <Laptop className="w-4 h-4 sm:w-5 sm:h-5" />,
  fashion: <Shirt className="w-4 h-4 sm:w-5 sm:h-5" />,
  footwear: <Footprints className="w-4 h-4 sm:w-5 sm:h-5" />,
  'home-lifestyle': <HomeIcon className="w-4 h-4 sm:w-5 sm:h-5" />,
  beauty: <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />,
  'watches-jewelry': <Watch className="w-4 h-4 sm:w-5 sm:h-5" />,
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  // Duplicate categories array to create a seamless infinite looping ticker
  const tickerItems = [...categories, ...categories, ...categories]

  return (
    <section className="py-8 sm:py-12 overflow-hidden">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-4 px-2">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <Sparkles className="w-4 h-4" />
            <span>Curated Collections • Continuous Ticker</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-black text-zinc-950 dark:text-white tracking-tight">
            Explore Top Categories
          </h2>
        </div>
        
        <div className="flex items-center gap-4">
          <span className="hidden md:inline-flex text-xs text-zinc-500 font-medium items-center gap-1.5">
            <span className="px-2 py-0.5 rounded-md bg-zinc-200 dark:bg-zinc-800 text-[10px] font-bold uppercase tracking-wider">
              Tip
            </span>
            Hover any card to pause ticker & zoom
          </span>
          <Link
            href="/products"
            className="text-xs sm:text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 flex items-center gap-1.5 transition-colors group"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Horizontal Scrolling Ticker Strip */}
      <div className="relative w-full overflow-hidden marquee-container py-4">
        {/* Left Fade Gradient Mask */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-zinc-50 dark:from-zinc-950 to-transparent z-20" />

        {/* Right Fade Gradient Mask */}
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-zinc-50 dark:from-zinc-950 to-transparent z-20" />

        {/* Continuous Animated Track */}
        <div className="animate-marquee flex items-center gap-4 sm:gap-6">
          {tickerItems.map((category, idx) => (
            <Link
              key={`${category.id}-${idx}`}
              href={`/categories/${category.slug}`}
              className="group relative w-[180px] sm:w-[220px] md:w-[250px] shrink-0 rounded-3xl overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800/90 transition-all duration-300 ease-out transform hover:scale-105 sm:hover:scale-110 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-indigo-500/25 hover:border-indigo-500/60 ring-2 ring-transparent hover:ring-indigo-500/30 z-10 hover:z-30 cursor-pointer select-none"
            >
              {/* Category Image Area */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                <img
                  src={category.image_url}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-115"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity" />

                {/* Category Icon Badge */}
                <div className="absolute top-3 left-3 w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md text-zinc-900 dark:text-white flex items-center justify-center shadow-lg shadow-black/20 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  {iconMap[category.slug] || <Sparkles className="w-4 h-4" />}
                </div>

                {/* Item Count Pill */}
                <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold tracking-wider">
                  {category.item_count || 15}+ Items
                </div>

                {/* Bottom Title inside Image */}
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h3 className="font-heading font-black text-xs sm:text-sm md:text-base leading-tight drop-shadow-md group-hover:text-indigo-300 transition-colors line-clamp-1">
                    {category.name}
                  </h3>
                  <p className="text-[10px] sm:text-[11px] text-zinc-300 font-medium mt-0.5 flex items-center gap-1 group-hover:text-white transition-colors">
                    <span>Explore Collection</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
