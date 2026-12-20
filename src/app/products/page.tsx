import React from 'react'
import Link from 'next/link'
import {
  SlidersHorizontal,
  ArrowUpDown,
  Search,
  Filter,
  X,
  Sparkles,
  ChevronRight,
} from 'lucide-react'
import { getProducts } from '@/lib/services/products'
import { getCategories } from '@/lib/services/categories'
import { ProductCard } from '@/components/storefront/product-card'
import { ProductCatalogClient } from '@/components/storefront/product-catalog-client'

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string
    search?: string
    sort?: string
    filter?: string
    minPrice?: string
    maxPrice?: string
  }>
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams
  const categorySlug = params.category
  const searchQuery = params.search
  const sortBy = (params.sort as any) || 'popular'

  const [allProducts, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ])

  return (
    <div className="space-y-8 pb-16">
      {/* Breadcrumb & Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs text-zinc-500 font-medium">
          <Link href="/" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-zinc-900 dark:text-white font-semibold">Catalog</span>
          {categorySlug && (
            <>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="capitalize text-indigo-600 dark:text-indigo-400">
                {categorySlug.replace('-', ' ')}
              </span>
            </>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <div>
            <h1 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
              {searchQuery
                ? `Results for "${searchQuery}"`
                : categorySlug
                ? categories.find((c) => c.slug === categorySlug)?.name || 'Products'
                : 'All Products & Collections'}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500 mt-1">
              Explore premium hand-picked essentials with verified authenticity.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Catalog Component with Filters & Live Sorting */}
      <ProductCatalogClient
        initialProducts={allProducts}
        categories={categories}
        initialCategory={categorySlug}
        initialSearch={searchQuery}
        initialSort={sortBy}
      />
    </div>
  )
}
