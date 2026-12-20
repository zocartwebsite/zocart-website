import React from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { getProducts } from '@/lib/services/products'
import { getCategories } from '@/lib/services/categories'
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
  const sortBy = params.sort || 'popular'

  const [allProducts, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ])

  return (
    <div className="space-y-8 pb-16">
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs text-[#777777] font-medium">
          <Link href="/" className="hover:text-[#111111] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#111111] font-semibold">Shop</span>
          {categorySlug && (
            <>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="capitalize text-[#111111]">
                {categorySlug.replace('-', ' ')}
              </span>
            </>
          )}
        </div>

        <div className="pt-2">
          <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#111111] tracking-tight">
            {searchQuery
              ? `Results for "${searchQuery}"`
              : categorySlug
              ? categories.find((c) => c.slug === categorySlug)?.name || 'Products'
              : 'All Products'}
          </h1>
          <p className="text-sm text-[#666666] mt-1">
            Thoughtfully curated essentials crafted for everyday living.
          </p>
        </div>
      </div>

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
