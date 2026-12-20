import React from 'react'
import Link from 'next/link'
import { ChevronRight, ArrowUpRight } from 'lucide-react'
import { getCategories } from '@/lib/services/categories'
import { getProducts } from '@/lib/services/products'

export default async function CategoriesPage() {
  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts(),
  ])

  return (
    <div className="space-y-10 pb-16">
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs text-[#777777] font-medium">
          <Link href="/" className="hover:text-[#111111] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#111111] font-semibold">Categories</span>
        </div>

        <div className="pt-2">
          <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#111111] tracking-tight">
            Browse Categories
          </h1>
          <p className="text-sm text-[#666666] mt-1">
            Explore curated collections across electronics, fashion, footwear, home, and beauty.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => {
          const categoryProductsCount = products.filter(
            (p) => p.category_slug === category.slug
          ).length

          return (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group flex flex-col rounded-3xl overflow-hidden bg-white border border-black/[0.06] transition-all duration-300 hover:shadow-[0_18px_40px_rgba(0,0,0,0.07)] hover:-translate-y-1"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F5F5]">
                <img
                  src={category.image_url}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-semibold text-[#111111]">
                    {categoryProductsCount || category.item_count || 12}+ items
                  </span>
                </div>
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[#111111] transition-colors group-hover:bg-[#111111] group-hover:text-white">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <h2 className="text-lg font-heading font-bold text-[#111111]">
                    {category.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#666666] line-clamp-2 leading-relaxed">
                    {category.description || 'Explore curated items built with timeless design and quality.'}
                  </p>
                </div>
                <span className="inline-flex items-center justify-center w-full py-2.5 rounded-full bg-[#F5F5F5] group-hover:bg-[#111111] text-[#111111] group-hover:text-white text-xs font-semibold transition-colors">
                  Explore collection
                </span>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
