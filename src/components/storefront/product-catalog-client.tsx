'use client'

import React, { useState, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  SlidersHorizontal,
  ArrowUpDown,
  Search,
  Filter,
  Star,
  Check,
  RotateCcw,
} from 'lucide-react'
import { Product, Category } from '@/types'
import { ProductCard } from '@/components/storefront/product-card'

interface ProductCatalogClientProps {
  initialProducts: Product[]
  categories: Category[]
  initialCategory?: string
  initialSearch?: string
  initialSort?: string
}

export function ProductCatalogClient({
  initialProducts,
  categories,
  initialCategory,
  initialSearch,
  initialSort = 'popular',
}: ProductCatalogClientProps) {
  useRouter()
  useSearchParams()

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all')
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch || '')
  const [maxPrice, setMaxPrice] = useState<number>(25000)
  const [minRating, setMinRating] = useState<number>(0)
  const [inStockOnly, setInStockOnly] = useState<boolean>(false)
  const [sortBy, setSortBy] = useState<string>(initialSort)
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)

  const filteredProducts = useMemo(() => {
    let list = [...initialProducts]

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags?.some((t) => t.toLowerCase().includes(q)) ||
          p.category_slug?.toLowerCase().includes(q)
      )
    }

    if (selectedCategory && selectedCategory !== 'all') {
      list = list.filter((p) => p.category_slug === selectedCategory)
    }

    list = list.filter((p) => p.price <= maxPrice)

    if (minRating > 0) {
      list = list.filter((p) => p.rating >= minRating)
    }

    if (inStockOnly) {
      list = list.filter((p) => p.stock > 0)
    }

    switch (sortBy) {
      case 'price-low':
        list.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        list.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        list.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        list.sort((a, b) => (b.is_new ? 1 : 0) - (a.is_new ? 1 : 0))
        break
      case 'popular':
      default:
        list.sort((a, b) => b.review_count - a.review_count)
        break
    }

    return list
  }, [initialProducts, selectedCategory, searchQuery, maxPrice, minRating, inStockOnly, sortBy])

  const handleResetFilters = () => {
    setSelectedCategory('all')
    setSearchQuery('')
    setMaxPrice(25000)
    setMinRating(0)
    setInStockOnly(false)
    setSortBy('popular')
  }

  const isFiltered =
    selectedCategory !== 'all' ||
    searchQuery !== '' ||
    maxPrice < 25000 ||
    minRating > 0 ||
    inStockOnly

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8 items-start">
      {/* Desktop Sidebar Filters */}
      <aside className="hidden lg:block space-y-6 p-6 rounded-3xl bg-[#F8F9FA] border border-black/[0.05] sticky top-24">
        <div className="flex items-center justify-between pb-4 border-b border-black/[0.06]">
          <div className="flex items-center gap-2 font-heading font-bold text-sm text-[#111111]">
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </div>
          {isFiltered && (
            <button
              onClick={handleResetFilters}
              className="text-xs text-[#555555] hover:text-[#111111] font-semibold flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          )}
        </div>

        {/* Category Filter */}
        <div className="space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#777777]">Category</p>
          <div className="space-y-1">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`w-full text-left px-3.5 py-2 rounded-full text-xs font-medium flex items-center justify-between transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#111111] text-white font-semibold'
                  : 'text-[#444444] hover:bg-black/[0.05]'
              }`}
            >
              <span>All Categories</span>
              <span className={selectedCategory === 'all' ? 'text-white/70' : 'text-[#888888]'}>
                {initialProducts.length}
              </span>
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`w-full text-left px-3.5 py-2 rounded-full text-xs font-medium flex items-center justify-between transition-colors ${
                  selectedCategory === cat.slug
                    ? 'bg-[#111111] text-white font-semibold'
                    : 'text-[#444444] hover:bg-black/[0.05]'
                }`}
              >
                <span className="truncate">{cat.name}</span>
                <span className={selectedCategory === cat.slug ? 'text-white/70' : 'text-[#888888]'}>
                  {initialProducts.filter((p) => p.category_slug === cat.slug).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Max Price */}
        <div className="space-y-3 pt-4 border-t border-black/[0.06]">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#777777]">Max Price</p>
            <span className="text-xs font-bold text-[#111111]">
              ₹{maxPrice.toLocaleString('en-IN')}
            </span>
          </div>
          <input
            type="range"
            min={1000}
            max={25000}
            step={500}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-[#111111] h-1.5 bg-black/[0.12] rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-[#777777] font-medium">
            <span>₹1,000</span>
            <span>₹25,000+</span>
          </div>
        </div>

        {/* Rating Filter */}
        <div className="space-y-2.5 pt-4 border-t border-black/[0.06]">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#777777]">Rating</p>
          <div className="space-y-1">
            {[4, 3, 2].map((stars) => (
              <button
                key={stars}
                onClick={() => setMinRating(minRating === stars ? 0 : stars)}
                className={`w-full text-left px-3.5 py-2 rounded-full text-xs font-medium flex items-center justify-between transition-colors ${
                  minRating === stars
                    ? 'bg-[#111111] text-white'
                    : 'text-[#444444] hover:bg-black/[0.05]'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <div className="flex text-amber-400">
                    {[...Array(stars)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span>&amp; up</span>
                </div>
                {minRating === stars && <Check className="w-3.5 h-3.5" />}
              </button>
            ))}
          </div>
        </div>

        {/* Stock Status */}
        <div className="pt-4 border-t border-black/[0.06]">
          <label className="flex items-center gap-2.5 cursor-pointer text-xs font-medium text-[#111111]">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="rounded accent-[#111111] w-4 h-4"
            />
            <span>In stock only</span>
          </label>
        </div>
      </aside>

      {/* Main Catalog Area */}
      <div className="lg:col-span-3 space-y-6">
        {/* Top Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 rounded-full bg-[#F8F9FA] border border-black/[0.05]">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
              className="lg:hidden px-4 py-1.5 rounded-full bg-white border border-black/[0.08] text-xs font-semibold text-[#111111] flex items-center gap-1.5"
            >
              <Filter className="w-3.5 h-3.5" />
              <span>Filters {isFiltered && '•'}</span>
            </button>

            <span className="text-xs text-[#666666] font-medium">
              Showing <strong className="text-[#111111]">{filteredProducts.length}</strong> products
            </span>
          </div>

          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#777777]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white text-xs font-semibold text-[#111111] rounded-full px-4 py-1.5 border border-black/[0.08] focus:outline-none focus:border-[#111111]"
            >
              <option value="popular">Most Popular</option>
              <option value="newest">New Arrivals</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Mobile Filter Chips */}
        {isMobileFilterOpen && (
          <div className="lg:hidden p-5 rounded-3xl bg-[#F8F9FA] border border-black/[0.05] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#777777]">
                Category
              </span>
              {isFiltered && (
                <button
                  onClick={handleResetFilters}
                  className="text-xs text-[#111111] font-semibold underline"
                >
                  Reset all
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-[#111111] text-white'
                    : 'bg-white text-[#111111] border border-black/[0.08]'
                }`}
              >
                All
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCategory(c.slug)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    selectedCategory === c.slug
                      ? 'bg-[#111111] text-white'
                      : 'bg-white text-[#111111] border border-black/[0.08]'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center rounded-3xl bg-[#F8F9FA] border border-black/[0.05] p-8">
            <div className="w-14 h-14 rounded-full bg-white border border-black/[0.06] flex items-center justify-center mx-auto mb-4 text-[#888888]">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-heading font-bold text-[#111111] mb-1">
              No products found
            </h3>
            <p className="text-xs text-[#666666] max-w-sm mx-auto mb-6">
              Try adjusting your filters or clearing your search query.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-6 py-2.5 rounded-full bg-[#111111] hover:bg-black text-white text-xs font-semibold transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
