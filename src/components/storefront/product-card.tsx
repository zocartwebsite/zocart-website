'use client'

import React from 'react'
import Link from 'next/link'
import {
  Heart,
  Eye,
  ShoppingBag,
  Star,
  Check,
  Flame,
} from 'lucide-react'
import { Product } from '@/types'
import { useStore } from '@/context/store-context'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist, setQuickViewProduct } = useStore()
  const isWishlisted = isInWishlist(product.id)

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, 1)
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product.id)
  }

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setQuickViewProduct(product)
  }

  return (
    <div className="group relative flex flex-col rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800/80 overflow-hidden shadow-sm hover:shadow-2xl hover:border-indigo-500/30 transition-all duration-300">
      
      {/* Product Image Area */}
      <div className="relative aspect-square w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <Link href={`/products/${product.slug}`} className="block w-full h-full">
          <img
            src={product.thumbnail || product.images[0]}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.discount_percentage ? (
            <span className="px-2.5 py-1 rounded-full bg-rose-600 text-white text-[11px] font-black tracking-wide shadow-md">
              -{product.discount_percentage}%
            </span>
          ) : null}
          {product.is_trending && (
            <span className="px-2.5 py-1 rounded-full bg-amber-500 text-black text-[10px] font-black tracking-wider uppercase flex items-center gap-1 shadow-md">
              <Flame className="w-3 h-3 fill-black" />
              HOT
            </span>
          )}
          {product.is_new && !product.is_trending && (
            <span className="px-2.5 py-1 rounded-full bg-indigo-600 text-white text-[10px] font-black tracking-wider uppercase shadow-md">
              NEW
            </span>
          )}
        </div>

        {/* Floating Action Buttons (Wishlist + Quick View) */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          <button
            onClick={handleWishlist}
            className={`w-9 h-9 rounded-2xl flex items-center justify-center backdrop-blur-md shadow-md transition-all ${
              isWishlisted
                ? 'bg-rose-500 text-white'
                : 'bg-white/90 dark:bg-zinc-900/90 text-zinc-700 dark:text-zinc-300 hover:text-rose-500 hover:bg-white'
            }`}
            title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
          </button>

          <button
            onClick={handleQuickView}
            className="w-9 h-9 rounded-2xl bg-white/90 dark:bg-zinc-900/90 hover:bg-white dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 flex items-center justify-center backdrop-blur-md shadow-md transition-all opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0"
            title="Quick View"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Add Overlay on Hover (Desktop) */}
        <div className="absolute inset-x-3 bottom-3 z-10 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hidden sm:block">
          <button
            onClick={handleQuickAdd}
            className="w-full py-3 bg-zinc-950/95 dark:bg-white/95 hover:bg-indigo-600 dark:hover:bg-indigo-500 text-white dark:text-zinc-950 hover:text-white dark:hover:text-white text-xs font-bold rounded-2xl shadow-xl backdrop-blur-md flex items-center justify-center gap-2 transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Quick Add</span>
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-zinc-500 mb-1.5">
            <span className="capitalize font-medium text-[11px] tracking-wide text-indigo-600 dark:text-indigo-400">
              {product.category_slug?.replace('-', ' ')}
            </span>
            <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 px-2 py-0.5 rounded-full text-[11px] font-bold">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
              <span className="text-zinc-400 text-[10px]">({product.review_count})</span>
            </div>
          </div>

          {/* Title */}
          <Link
            href={`/products/${product.slug}`}
            className="block font-bold text-sm sm:text-base text-zinc-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors line-clamp-2 leading-snug"
          >
            {product.title}
          </Link>
        </div>

        {/* Price & Stock Indicator */}
        <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800/80 flex items-end justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-base sm:text-lg font-black text-zinc-900 dark:text-white tracking-tight">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.original_price && (
                <span className="text-xs text-zinc-400 line-through">
                  ₹{product.original_price.toLocaleString('en-IN')}
                </span>
              )}
            </div>
            {product.stock <= 5 && product.stock > 0 && (
              <p className="text-[10px] font-semibold text-rose-500 mt-0.5">
                Only {product.stock} left in stock!
              </p>
            )}
          </div>

          {/* Mobile Quick Add Button */}
          <button
            onClick={handleQuickAdd}
            className="sm:hidden p-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 shadow-md shadow-indigo-600/30"
            title="Add to cart"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
