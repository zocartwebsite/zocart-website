'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Star, ShoppingBag, Heart, ShieldCheck, Truck } from 'lucide-react'
import { useStore } from '@/context/store-context'
import { EASE_PREMIUM } from '@/components/ui/motion'

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isInWishlist } = useStore()
  const [selectedImage, setSelectedImage] = useState(0)

  const isWishlisted = quickViewProduct ? isInWishlist(quickViewProduct.id) : false
  const images = quickViewProduct
    ? quickViewProduct.images && quickViewProduct.images.length > 0
      ? quickViewProduct.images
      : [quickViewProduct.thumbnail]
    : []

  const handleAddToCart = () => {
    if (!quickViewProduct) return
    addToCart(quickViewProduct, 1, 'Default')
    setQuickViewProduct(null)
  }

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewProduct(null)}
            className="fixed inset-0 bg-black/45 backdrop-blur-[3px]"
          />

          <div className="flex min-h-full items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: EASE_PREMIUM }}
              className="relative w-full max-w-3xl rounded-3xl bg-white shadow-2xl border border-black/[0.06] overflow-hidden"
            >
              <button
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#F5F5F5] hover:bg-[#EAEAEA] text-[#111111] flex items-center justify-center transition-colors"
                aria-label="Close quick view"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 sm:p-8">
                {/* Gallery */}
                <div className="space-y-3">
                  <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#F5F5F5]">
                    <img
                      src={images[selectedImage] || quickViewProduct.thumbnail}
                      alt={quickViewProduct.title}
                      className="w-full h-full object-cover"
                    />
                    {quickViewProduct.discount_percentage ? (
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#111111] text-white text-[11px] font-bold">
                        -{quickViewProduct.discount_percentage}%
                      </span>
                    ) : null}
                  </div>

                  {images.length > 1 && (
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {images.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSelectedImage(idx)}
                          className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition-all shrink-0 bg-[#F5F5F5] ${
                            selectedImage === idx
                              ? 'border-[#111111]'
                              : 'border-transparent opacity-65 hover:opacity-100'
                          }`}
                        >
                          <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="flex flex-col justify-between space-y-5">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#777777]">
                      {quickViewProduct.category_slug?.replace('-', ' ')}
                    </span>

                    <h3 className="text-xl sm:text-2xl font-heading font-extrabold text-[#111111] mt-1 leading-tight">
                      {quickViewProduct.title}
                    </h3>

                    <div className="flex items-center gap-2 mt-2.5">
                      <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F5F5F5] text-xs font-bold text-[#111111]">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{quickViewProduct.rating}</span>
                      </div>
                      <span className="text-xs text-[#777777]">
                        {quickViewProduct.review_count} reviews
                      </span>
                    </div>

                    <div className="flex items-baseline gap-2.5 mt-4">
                      <span className="text-2xl font-extrabold text-[#111111]">
                        ₹{quickViewProduct.price.toLocaleString('en-IN')}
                      </span>
                      {quickViewProduct.original_price && (
                        <span className="text-sm text-[#888888] line-through">
                          ₹{quickViewProduct.original_price.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm text-[#555555] mt-3 line-clamp-3 leading-relaxed">
                      {quickViewProduct.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2.5 mt-5 pt-4 border-t border-black/[0.06] text-xs text-[#555555]">
                      <div className="flex items-center gap-1.5">
                        <Truck className="w-4 h-4 text-[#111111]" />
                        <span>Free shipping ₹999+</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#111111]" />
                        <span>100% authentic</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-black/[0.06]">
                    <div className="flex gap-2.5">
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        onClick={handleAddToCart}
                        className="flex-1 py-3 px-6 rounded-full bg-[#111111] hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add to cart</span>
                      </motion.button>

                      <motion.button
                        whileTap={{ scale: 0.92 }}
                        onClick={() => toggleWishlist(quickViewProduct.id)}
                        className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors shrink-0 ${
                          isWishlisted
                            ? 'bg-[#111111] border-[#111111] text-white'
                            : 'border-black/[0.1] text-[#111111] hover:bg-[#F5F5F5]'
                        }`}
                        aria-label="Toggle wishlist"
                      >
                        <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
                      </motion.button>
                    </div>

                    <Link
                      href={`/products/${quickViewProduct.slug}`}
                      onClick={() => setQuickViewProduct(null)}
                      className="block text-center text-xs font-semibold text-[#111111] hover:underline"
                    >
                      View full product details →
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  )
}
