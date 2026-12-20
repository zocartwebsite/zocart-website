'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  Star,
  ShoppingBag,
  Heart,
  Truck,
  RotateCcw,
  ShieldCheck,
  ChevronRight,
  MapPin,
} from 'lucide-react'
import { Product } from '@/types'
import { useStore } from '@/context/store-context'
import { ProductCard } from '@/components/storefront/product-card'

interface ProductDetailViewProps {
  product: Product
  relatedProducts: Product[]
}

export function ProductDetailView({ product, relatedProducts }: ProductDetailViewProps) {
  const router = useRouter()
  const { addToCart, toggleWishlist, isInWishlist } = useStore()

  const [activeImage, setActiveImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState<string>('Medium')
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'reviews'>('details')
  const [pincode, setPincode] = useState('')
  const [deliveryStatus, setDeliveryStatus] = useState<string | null>(null)

  const isWishlisted = isInWishlist(product.id)
  const images = product.images && product.images.length > 0 ? product.images : [product.thumbnail]

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize)
  }

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedSize)
    router.push('/checkout')
  }

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault()
    if (pincode.length === 6) {
      setDeliveryStatus('Delivery in 2 business days · Free Shipping eligible')
    } else {
      setDeliveryStatus('Please enter a valid 6-digit PIN code.')
    }
  }

  const savings = product.original_price ? product.original_price - product.price : 0

  return (
    <div className="space-y-16 pb-12">
      {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#777777] font-medium">
        <Link href="/" className="hover:text-[#111111] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/products" className="hover:text-[#111111] transition-colors">
          Shop
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link
          href={`/categories/${product.category_slug}`}
          className="capitalize hover:text-[#111111] transition-colors"
        >
          {product.category_slug?.replace('-', ' ')}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#111111] font-semibold truncate max-w-[200px] sm:max-w-xs">{product.title}</span>
      </div>

      {/* Main Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-[#F5F5F5] border border-black/[0.04]">
            <img
              src={images[activeImage] || product.thumbnail}
              alt={product.title}
              className="w-full h-full object-cover transition-all duration-300"
            />
            {product.discount_percentage ? (
              <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#111111] text-white text-xs font-bold tracking-wide">
                -{product.discount_percentage}% OFF
              </span>
            ) : null}
          </div>

          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all shrink-0 bg-[#F5F5F5] ${
                    activeImage === idx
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

        {/* Info & Purchase Controls */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <span className="px-3.5 py-1 rounded-full bg-[#F5F5F5] text-[11px] font-bold uppercase tracking-wider text-[#111111]">
                {product.category_slug?.replace('-', ' ')}
              </span>
              <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-[#111111] tracking-tight leading-tight">
              {product.title}
            </h1>

            <div className="flex items-center gap-3">
              <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F5F5F5] text-xs font-bold text-[#111111]">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{product.rating}</span>
              </div>
              <span className="text-xs text-[#666666]">
                {product.review_count} verified ratings
              </span>
            </div>

            {/* Price Surface */}
            <div className="p-5 rounded-2xl bg-[#F5F5F5] flex items-baseline justify-between gap-4">
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-extrabold text-[#111111]">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  {product.original_price && (
                    <span className="text-base text-[#888888] line-through">
                      ₹{product.original_price.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
                {savings > 0 && (
                  <p className="text-xs font-semibold text-emerald-700 mt-1">
                    Save ₹{savings.toLocaleString('en-IN')} ({product.discount_percentage}% off)
                  </p>
                )}
              </div>
              <span className="text-[11px] text-[#777777] text-right">
                Inclusive of all taxes
              </span>
            </div>

            <p className="text-sm text-[#555555] leading-relaxed">{product.description}</p>

            {/* Variant Pills */}
            <div className="space-y-2.5 pt-1">
              <span className="text-xs font-bold text-[#111111] block">Select Edition</span>
              <div className="flex flex-wrap gap-2">
                {['Standard', 'Medium', 'Pro / XL'].map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all border ${
                      selectedSize === sz
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-white text-[#111111] border-black/[0.1] hover:bg-[#F5F5F5]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold text-[#111111]">Quantity</span>
              <div className="inline-flex items-center rounded-full bg-[#F5F5F5] px-2 py-1">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded-full hover:bg-white text-[#111111] font-bold transition-colors"
                >
                  -
                </button>
                <span className="w-8 text-center text-xs font-bold text-[#111111]">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  className="w-8 h-8 rounded-full hover:bg-white text-[#111111] font-bold transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Pill CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className="flex-1 py-3.5 px-6 rounded-full bg-[#111111] hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to cart</span>
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleBuyNow}
                className="flex-1 py-3.5 px-6 rounded-full bg-[#F5F5F5] hover:bg-[#EAEAEA] text-[#111111] font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <span>Buy Now</span>
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={() => toggleWishlist(product.id)}
                className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors shrink-0 ${
                  isWishlisted
                    ? 'bg-[#111111] border-[#111111] text-white'
                    : 'border-black/[0.1] text-[#111111] hover:bg-[#F5F5F5]'
                }`}
                aria-label="Toggle wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-white' : ''}`} />
              </motion.button>
            </div>

            {/* Pincode Estimator */}
            <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-black/[0.05] space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#111111]">
                <MapPin className="w-4 h-4" />
                <span>Check delivery estimate</span>
              </div>
              <form onSubmit={handleCheckPincode} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter 6-digit PIN code"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="flex-1 px-4 py-2 text-xs bg-white rounded-full border border-black/[0.08] focus:border-[#111111] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#111111] hover:bg-black text-white text-xs font-semibold rounded-full transition-colors shrink-0"
                >
                  Check
                </button>
              </form>
              {deliveryStatus && (
                <p className="text-xs font-medium text-emerald-700 px-1">{deliveryStatus}</p>
              )}
            </div>

            {/* Trust row */}
            <div className="grid grid-cols-3 gap-3 text-center text-[11px] text-[#555555]">
              <div className="p-3 rounded-2xl bg-[#F5F5F5]">
                <Truck className="w-4 h-4 text-[#111111] mx-auto mb-1" />
                <span className="font-semibold text-[#111111] block">Free Shipping</span>
                <span className="text-[10px]">Orders ₹999+</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#F5F5F5]">
                <RotateCcw className="w-4 h-4 text-[#111111] mx-auto mb-1" />
                <span className="font-semibold text-[#111111] block">Easy Returns</span>
                <span className="text-[10px]">7-day pickup</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#F5F5F5]">
                <ShieldCheck className="w-4 h-4 text-[#111111] mx-auto mb-1" />
                <span className="font-semibold text-[#111111] block">100% Genuine</span>
                <span className="text-[10px]">Verified brands</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="pt-8 border-t border-black/[0.06]">
        <div className="flex gap-2 border-b border-black/[0.06] pb-3 overflow-x-auto">
          {[
            { id: 'details', label: 'Overview' },
            { id: 'specs', label: 'Specifications' },
            { id: 'reviews', label: `Reviews (${product.review_count})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as 'details' | 'specs' | 'reviews')}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors shrink-0 ${
                activeTab === tab.id
                  ? 'bg-[#111111] text-white'
                  : 'text-[#666666] hover:text-[#111111] hover:bg-[#F5F5F5]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="pt-6">
          {activeTab === 'details' && (
            <div className="space-y-4 max-w-3xl text-sm text-[#444444] leading-relaxed">
              <p>{product.description}</p>
              <p>
                Every item is crafted under strict quality controls for durability, performance, and refined minimalist aesthetics.
              </p>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="max-w-2xl rounded-2xl overflow-hidden border border-black/[0.06] divide-y divide-black/[0.06]">
              <div className="flex py-3.5 px-5 bg-[#F8F9FA] text-xs">
                <span className="w-1/3 font-semibold text-[#666666]">SKU</span>
                <span className="w-2/3 font-semibold text-[#111111]">
                  {product.sku || 'ZOC-PRD-DEFAULT'}
                </span>
              </div>
              <div className="flex py-3.5 px-5 text-xs">
                <span className="w-1/3 font-semibold text-[#666666]">Category</span>
                <span className="w-2/3 font-semibold text-[#111111] capitalize">
                  {product.category_slug}
                </span>
              </div>
              {product.specifications &&
                Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex py-3.5 px-5 text-xs">
                    <span className="w-1/3 font-semibold text-[#666666]">{key}</span>
                    <span className="w-2/3 font-semibold text-[#111111]">{value}</span>
                  </div>
                ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-5 max-w-3xl">
              <div className="p-6 rounded-3xl bg-[#F5F5F5] flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-extrabold text-[#111111]">{product.rating}</span>
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-[#666666] mt-1">
                    Based on {product.review_count} verified ratings
                  </p>
                </div>
                <button
                  onClick={() => alert('Review form submitted!')}
                  className="px-5 py-2.5 rounded-full bg-[#111111] hover:bg-black text-white text-xs font-semibold transition-colors"
                >
                  Write a Review
                </button>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-black/[0.06] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-[#111111]">Aarav M.</span>
                  <span className="text-[11px] text-[#777777]">Verified Purchase</span>
                </div>
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-[#555555] leading-relaxed">
                  Clean build quality and minimal packaging. Fast delivery to Pune within 48 hours.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="pt-10 border-t border-black/[0.06] space-y-7">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-heading font-extrabold text-[#111111] tracking-tight">
              You May Also Like
            </h2>
            <Link href="/products" className="text-xs font-semibold text-[#111111] hover:underline">
              View all →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {relatedProducts.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
