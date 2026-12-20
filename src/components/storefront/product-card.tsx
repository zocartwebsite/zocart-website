'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react'
import { Product } from '@/types'
import { useStore } from '@/context/store-context'
import { EASE_PREMIUM, SPRING_SNAPPY, PopBadge } from '@/components/ui/motion'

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

  const badgeLabel = product.discount_percentage
    ? `-${product.discount_percentage}%`
    : product.is_new
    ? 'NEW'
    : product.is_trending
    ? 'POPULAR'
    : null

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.25, ease: EASE_PREMIUM }}
      style={{ willChange: 'transform' }}
      className="group flex flex-col h-full rounded-3xl bg-white border border-black/[0.06] overflow-hidden transition-shadow duration-300 hover:shadow-[0_18px_42px_rgba(0,0,0,0.08)]"
    >
      {/* Soft Gray Image Container */}
      <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#F5F5F5]">
        <Link href={`/products/${product.slug}`} className="block w-full h-full">
          <img
            src={product.thumbnail || product.images[0]}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 will-change-transform"
          />
        </Link>

        {/* Top-left Playful Pill Badge */}
        {badgeLabel && (
          <div className="absolute top-3 left-3 sm:top-3.5 sm:left-3.5 z-10 pointer-events-none">
            <PopBadge className="inline-flex items-center px-3 py-1 rounded-full bg-[#111111] text-white text-[11px] font-bold tracking-wide shadow-sm">
              {badgeLabel}
            </PopBadge>
          </div>
        )}

        {/* Top-right Wishlist Heart + Quick View */}
        <div className="absolute top-3 right-3 sm:top-3.5 sm:right-3.5 flex flex-col gap-2 z-10">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.85, rotate: isWishlisted ? 0 : -12 }}
            transition={SPRING_SNAPPY}
            onClick={handleWishlist}
            className={`w-10 h-10 sm:w-9 sm:h-9 rounded-full flex items-center justify-center backdrop-blur-md shadow-sm transition-colors ${
              isWishlisted
                ? 'bg-[#111111] text-white'
                : 'bg-white/95 text-[#111111] hover:bg-white'
            }`}
            title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
            aria-label={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
          </motion.button>

          <button
            onClick={handleQuickView}
            className="hidden sm:flex w-9 h-9 rounded-full bg-white/95 hover:bg-white text-[#111111] items-center justify-center backdrop-blur-md shadow-sm transition-all opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0"
            title="Quick View"
            aria-label="Quick View"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-4">
        <div className="space-y-2">
          {/* Category & Rating */}
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="capitalize font-medium text-[#777777] truncate">
              {product.category_slug?.replace('-', ' ')}
            </span>
            <div className="flex items-center gap-1 text-[#111111] font-semibold shrink-0">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
              <span className="text-[#888888] font-normal">({product.review_count})</span>
            </div>
          </div>

          {/* Title */}
          <Link
            href={`/products/${product.slug}`}
            className="block font-heading font-bold text-sm sm:text-[15px] text-[#111111] hover:opacity-75 transition-opacity line-clamp-2 leading-snug min-h-[2.6em]"
          >
            {product.title}
          </Link>
        </div>

        {/* Price & Full-width Black Pill Button */}
        <div className="space-y-3">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-base sm:text-lg font-extrabold text-[#111111] tracking-tight">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.original_price && (
              <span className="text-xs text-[#888888] line-through">
                ₹{product.original_price.toLocaleString('en-IN')}
              </span>
            )}
            {product.stock <= 5 && product.stock > 0 && (
              <span className="ml-auto text-[10px] font-semibold text-rose-600">
                {product.stock} left
              </span>
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            onClick={handleQuickAdd}
            className="w-full min-h-[42px] py-2.5 px-4 rounded-full bg-[#111111] hover:bg-black text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add to cart</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
