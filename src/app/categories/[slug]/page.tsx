import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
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

  return (
    <div className="space-y-8 pb-16">
      <div className="relative rounded-3xl overflow-hidden bg-[#111111] text-white p-8 sm:p-12 min-h-[220px] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45"
          style={{ backgroundImage: `url(${category.image_url})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

        <div className="relative z-10 max-w-xl space-y-3">
          <div className="flex items-center gap-2 text-xs text-white/75 font-medium">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/categories" className="hover:text-white transition-colors">
              Categories
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white font-semibold">{category.name}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-heading font-extrabold tracking-tight text-white">
            {category.name}
          </h1>

          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            {category.description || 'Explore curated products in this collection.'}
          </p>
        </div>
      </div>

      <ProductCatalogClient
        initialProducts={allProducts}
        categories={allCategories}
        initialCategory={slug}
      />
    </div>
  )
}
