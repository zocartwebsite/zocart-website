'use client'

import React, { useState, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  SlidersHorizontal,
  ArrowUpDown,
  Search,
  Filter,
  X,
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
  const router = useRouter()
  const searchParams = useSearchParams()

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all')
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch || '')
  const [maxPrice, setMaxPrice] = useState<number>(25000)
  const [minRating, setMinRating] = useState<number>(0)
  const [inStockOnly, setInStockOnly] = useState<boolean>(false)
  const [sortBy, setSortBy] = useState<string>(initialSort)
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)

  // Filtered & sorted products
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
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
      
      {/* 1. Desktop Sidebar Filters */}
      <aside className="hidden lg:block space-y-6 p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 sticky top-20 transition-all">
        <div className="flex items-center justify-between pb-4 border-b border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center gap-2 font-bold text-sm text-zinc-900 dark:text-white">
            <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
            <span>Filters</span>
          </div>
          {isFiltered && (
            <button
              onClick={handleResetFilters}
              className="text-xs text-rose-500 hover:text-rose-600 font-semibold flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          )}
        </div>

        {/* Category Filter */}
        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">Category</p>
          <div className="space-y-1.5">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              <span>All Categories</span>
              <span className="text-[10px] text-zinc-400">{initialProducts.length}</span>
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                  selectedCategory === cat.slug
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                <span className="truncate">{cat.name}</span>
                <span className="text-[10px] text-zinc-400">
                  {initialProducts.filter((p) => p.category_slug === cat.slug).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Price Range Slider */}
        <div className="space-y-3 pt-4 border-t border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">Max Price</p>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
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
            className="w-full accent-indigo-600 h-1.5 bg-zinc-200 dark:bg-zinc-700 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-zinc-400 font-medium">
            <span>₹1,000</span>
            <span>₹25,000+</span>
          </div>
        </div>

        {/* Rating Filter */}
        <div className="space-y-3 pt-4 border-t border-zinc-100 dark:border-zinc-800">
          <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">Customer Rating</p>
          <div className="space-y-1">
            {[4, 3, 2].map((stars) => (
              <button
                key={stars}
                onClick={() => setMinRating(minRating === stars ? 0 : stars)}
                className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-medium flex items-center justify-between transition-colors ${
                  minRating === stars
                    ? 'bg-amber-50 text-amber-900 dark:bg-amber-950/50 dark:text-amber-300 font-bold'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <div className="flex text-amber-400">
                    {[...Array(stars)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span>& Up</span>
                </div>
                {minRating === stars && <Check className="w-3.5 h-3.5 text-amber-600" />}
              </button>
            ))}
          </div>
        </div>

        {/* Stock Status */}
        <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800">
          <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-zinc-700 dark:text-zinc-300">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="rounded accent-indigo-600 w-4 h-4"
            />
            <span>In Stock Items Only</span>
          </label>
        </div>
      </aside>

      {/* 2. Main Product Catalog View */}
      <div className="lg:col-span-3 space-y-6">
        
        {/* Top Filter and Sort Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm">
          
          <div className="flex items-center gap-3">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
              className="lg:hidden px-3.5 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-xs font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-2"
            >
              <Filter className="w-3.5 h-3.5" />
              <span>Filters {isFiltered && '•'}</span>
            </button>

            <span className="text-xs text-zinc-500 font-medium">
              Showing <strong className="text-zinc-900 dark:text-white font-bold">{filteredProducts.length}</strong> items
            </span>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-3.5 h-3.5 text-zinc-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-zinc-100 dark:bg-zinc-800 text-xs font-bold text-zinc-800 dark:text-zinc-200 rounded-xl px-3 py-2 border-none focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            >
              <option value="popular">Most Popular</option>
              <option value="newest">New Arrivals</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Mobile Filter Drawer */}
        {isMobileFilterOpen && (
          <div className="lg:hidden p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4 animate-in slide-in-from-top-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-zinc-400">Quick Filters</span>
              {isFiltered && (
                <button onClick={handleResetFilters} className="text-xs text-rose-500 font-semibold">
                  Reset All
                </button>
              )}
            </div>
            
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                  selectedCategory === 'all'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                }`}
              >
                All
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCategory(c.slug)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                    selectedCategory === c.slug
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Product Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 p-8">
            <div className="w-16 h-16 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mx-auto mb-4 text-zinc-400">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">
              No products found
            </h3>
            <p className="text-xs text-zinc-500 max-w-sm mx-auto mb-6">
              We couldn&apos;t find any items matching your selected criteria. Try adjusting your filters or search terms.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-md shadow-indigo-600/30"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

    </div>
  )
}
