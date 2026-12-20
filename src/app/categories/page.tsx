import React from 'react'
import Link from 'next/link'
import { ChevronRight, ArrowRight, Sparkles } from 'lucide-react'
import { getCategories } from '@/lib/services/categories'
import { getProducts } from '@/lib/services/products'

export default async function CategoriesPage() {
  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts(),
  ])

  return (
    <div className="space-y-10 pb-16">
      {/* Breadcrumb & Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs text-zinc-500 font-medium">
          <Link href="/" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-zinc-900 dark:text-white font-semibold">Categories</span>
        </div>

        <div className="pt-2">
          <h1 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
            All Product Categories
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 mt-1">
            Browse our handpicked collections across tech, fashion, sneakers, and lifestyle.
          </p>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => {
          const categoryProductsCount = products.filter(
            (p) => p.category_slug === category.slug
          ).length

          return (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group relative flex flex-col rounded-3xl overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm hover:shadow-2xl hover:border-indigo-500/40 transition-all duration-300"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                <img
                  src={category.image_url}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
                    {categoryProductsCount || 12}+ Items Available
                  </span>
                  <h2 className="text-xl font-black group-hover:text-indigo-300 transition-colors">
                    {category.name}
                  </h2>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                  {category.description || 'Explore premium items curated with authenticity and quality.'}
                </p>

                <div className="pt-4 mt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  <span>Browse Collection</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
