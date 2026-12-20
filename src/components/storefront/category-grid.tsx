'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Category } from '@/types'
import { EASE_PREMIUM, Reveal } from '@/components/ui/motion'

interface CategoryGridProps {
  categories: Category[]
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <section className="space-y-7 sm:space-y-8">
      {/* Section Header */}
      <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#777777] mb-2">
            Shop by Category
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-[#111111] tracking-tight">
            Explore Our Collections
          </h2>
        </div>

        <Link
          href="/categories"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:opacity-70 transition-opacity group"
        >
          <span>All categories</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </Reveal>

      {/* Bento-Style Rounded Category Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 auto-rows-[220px] sm:auto-rows-[240px]">
        {categories.slice(0, 6).map((category, idx) => {
          // Balanced bento spans on desktop:
          // Row 1: idx 0 (2 cols), idx 1 (1 col), idx 2 (1 col)
          // Row 2: idx 3 (1 col), idx 4 (1 col), idx 5 (2 cols)
          const isWide = idx === 0 || idx === 5
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE_PREMIUM }}
              style={{ willChange: 'transform, opacity' }}
              className={isWide ? 'sm:col-span-2 lg:col-span-2' : 'sm:col-span-1 lg:col-span-1'}
            >
              <Link
                href={`/categories/${category.slug}`}
                className="group relative flex h-full w-full rounded-3xl overflow-hidden bg-[#F5F5F5] border border-black/[0.04] transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)]"
              >
                <img
                  src={category.image_url}
                  alt={category.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Soft dark bottom scrim for crisp white legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent transition-opacity duration-300 group-hover:from-black/75" />

                {/* Top item count pill */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-semibold text-[#111111]">
                    {category.item_count || 15}+ items
                  </span>
                </div>

                {/* Top-right arrow icon */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[#111111] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#111111] group-hover:text-white">
                  <ArrowUpRight className="w-4 h-4" />
                </div>

                {/* Bottom title */}
                <div className="relative z-10 mt-auto p-5 sm:p-6 text-white">
                  <h3 className="font-heading font-bold text-lg sm:text-xl leading-tight">
                    {category.name}
                  </h3>
                  {isWide && category.description && (
                    <p className="text-xs sm:text-sm text-white/80 mt-1 line-clamp-1 max-w-md">
                      {category.description}
                    </p>
                  )}
                </div>
              </Link>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
