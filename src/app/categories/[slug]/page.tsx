import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight, ArrowLeft, Sparkles } from 'lucide-react'
import { getCategories, getCategoryBySlug } from '@/lib/services/categories'
import { getProducts } from '@/lib/services/products'
import { ProductCatalogClient } from '@/components/storefront/product-catalog-client'

interface CategoryPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function CategoryDetailPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const [category, allCategories, allProducts] = await Promise.all([
    getCategoryBySlug(slug),
    getCategories(),
    getProducts(),
  ])

  if (!category) {
    notFound()
  }

  const categoryProducts = allProducts.filter((p) => p.category_slug === slug)

  return (
    <div className="space-y-8 pb-16">
      {/* Category Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-zinc-950 text-white p-8 sm:p-12 border border-zinc-800 shadow-xl">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${category.image_url})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent" />

        <div className="relative z-10 max-w-xl space-y-3">
          <div className="flex items-center gap-2 text-xs text-zinc-400 font-medium">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/categories" className="hover:text-white transition-colors">
              Categories
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-indigo-400 font-bold">{category.name}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            {category.name}
          </h1>

          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            {category.description || 'Explore the best curated products in this collection.'}
          </p>
        </div>
      </div>

      {/* Catalog with selected category preset */}
      <ProductCatalogClient
        initialProducts={allProducts}
        categories={allCategories}
        initialCategory={slug}
      />
    </div>
  )
}
