'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Star,
  ShoppingBag,
  Heart,
  Truck,
  RotateCcw,
  ShieldCheck,
  Zap,
  Check,
  Share2,
  ChevronRight,
  Sparkles,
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
      setDeliveryStatus('Delivery by Friday, 2 business days • Free Shipping')
    } else {
      setDeliveryStatus('Please enter a valid 6-digit PIN code.')
    }
  }

  const savings = product.original_price ? product.original_price - product.price : 0

  return (
    <div className="space-y-16 pb-20">
      
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-zinc-500 font-medium">
        <Link href="/" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/products" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
          Products
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link
          href={`/categories/${product.category_slug}`}
          className="capitalize hover:text-zinc-900 dark:hover:text-white transition-colors"
        >
          {product.category_slug?.replace('-', ' ')}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-zinc-900 dark:text-white font-semibold truncate max-w-xs">
          {product.title}
        </span>
      </div>

      {/* Main Product Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        
        {/* Left: Gallery (5 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-md">
            <img
              src={images[activeImage] || product.thumbnail}
              alt={product.title}
              className="w-full h-full object-cover transition-all duration-300"
            />
            {product.discount_percentage ? (
              <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-rose-600 text-white text-xs font-black tracking-wide shadow-lg">
                -{product.discount_percentage}% OFF
              </span>
            ) : null}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all shrink-0 bg-white dark:bg-zinc-900 ${
                    activeImage === idx
                      ? 'border-indigo-600 ring-4 ring-indigo-600/20'
                      : 'border-zinc-200 dark:border-zinc-800 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumb" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Info & Purchase Controls (7 cols) */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            
            {/* Category tag & Stock */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1 rounded-full">
                {product.category_slug?.replace('-', ' ')}
              </span>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {product.stock > 0 ? `In Stock (${product.stock} units)` : 'Out of Stock'}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-zinc-900 dark:text-white tracking-tight leading-tight">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 px-3 py-1 rounded-xl text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{product.rating}</span>
              </div>
              <span className="text-xs text-zinc-500 font-medium">
                {product.review_count} verified ratings & customer feedback
              </span>
            </div>

            {/* Price Box */}
            <div className="p-4 rounded-2xl bg-zinc-100/70 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 flex items-baseline justify-between">
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-black text-zinc-900 dark:text-white">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  {product.original_price && (
                    <span className="text-base text-zinc-400 line-through font-medium">
                      ₹{product.original_price.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
                {savings > 0 && (
                  <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                    You save ₹{savings.toLocaleString('en-IN')} ({product.discount_percentage}% off)
                  </p>
                )}
              </div>
              <span className="text-[11px] text-zinc-500 font-medium text-right">
                Inclusive of all taxes
              </span>
            </div>

            {/* Short Description */}
            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {product.description}
            </p>

            {/* Size / Variant Options */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs font-bold text-zinc-700 dark:text-zinc-300">
                <span>Select Size / Edition</span>
                <span className="text-indigo-600 dark:text-indigo-400 cursor-pointer">Size Guide</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {['Standard', 'Medium', 'Pro / XL'].map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                      selectedSize === sz
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300 ring-2 ring-indigo-600/20'
                        : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 pt-2">
              <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Quantity:</span>
              <div className="flex items-center border border-zinc-200 dark:border-zinc-700 rounded-xl bg-white dark:bg-zinc-900 px-2 py-1">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-2 py-1 text-zinc-500 hover:text-zinc-900 dark:hover:text-white font-bold"
                >
                  -
                </button>
                <span className="w-8 text-center text-xs font-bold text-zinc-900 dark:text-white">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  className="px-2 py-1 text-zinc-500 hover:text-zinc-900 dark:hover:text-white font-bold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 py-4 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2.5 transition-all hover:scale-[1.01]"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Add to Shopping Bag</span>
              </button>

              <button
                onClick={handleBuyNow}
                className="flex-1 py-4 px-6 rounded-2xl bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-100 font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
              >
                <Zap className="w-4 h-4 fill-current" />
                <span>Buy Now (Instant Checkout)</span>
              </button>

              <button
                onClick={() => toggleWishlist(product.id)}
                className={`p-4 rounded-2xl border transition-all flex items-center justify-center ${
                  isWishlisted
                    ? 'bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-950/40 dark:border-rose-900'
                    : 'border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
                title="Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-600' : ''}`} />
              </button>
            </div>

            {/* Pincode Check Delivery Box */}
            <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 space-y-2 mt-4">
              <div className="flex items-center gap-2 text-xs font-bold text-zinc-800 dark:text-zinc-200">
                <MapPin className="w-4 h-4 text-indigo-600" />
                <span>Delivery & Logistics Estimator</span>
              </div>
              <form onSubmit={handleCheckPincode} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter 6-digit Pincode"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs bg-zinc-100 dark:bg-zinc-800 rounded-xl border border-transparent focus:border-indigo-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-zinc-900 dark:bg-zinc-700 hover:bg-zinc-800 text-white text-xs font-bold rounded-xl transition-colors shrink-0"
                >
                  Check
                </button>
              </form>
              {deliveryStatus && (
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {deliveryStatus}
                </p>
              )}
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 pt-2 text-center text-[11px] text-zinc-600 dark:text-zinc-400">
              <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-100 dark:border-zinc-800">
                <Truck className="w-5 h-5 text-indigo-500 mx-auto mb-1" />
                <span className="font-semibold block">Free Shipping</span>
                <span className="text-[10px] text-zinc-400">On orders ₹999+</span>
              </div>
              <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-100 dark:border-zinc-800">
                <RotateCcw className="w-5 h-5 text-indigo-500 mx-auto mb-1" />
                <span className="font-semibold block">7 Days Return</span>
                <span className="text-[10px] text-zinc-400">Doorstep pickup</span>
              </div>
              <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-100 dark:border-zinc-800">
                <ShieldCheck className="w-5 h-5 text-indigo-500 mx-auto mb-1" />
                <span className="font-semibold block">100% Genuine</span>
                <span className="text-[10px] text-zinc-400">Direct from brands</span>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Tabs: Specifications & Customer Reviews */}
      <div className="pt-8 border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex border-b border-zinc-200 dark:border-zinc-800 gap-8">
          <button
            onClick={() => setActiveTab('details')}
            className={`pb-4 text-sm font-bold transition-all relative ${
              activeTab === 'details'
                ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600'
                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            Product Overview
          </button>
          <button
            onClick={() => setActiveTab('specs')}
            className={`pb-4 text-sm font-bold transition-all relative ${
              activeTab === 'specs'
                ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600'
                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            Specifications
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-4 text-sm font-bold transition-all relative ${
              activeTab === 'reviews'
                ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600'
                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            Customer Reviews ({product.review_count})
          </button>
        </div>

        <div className="pt-6">
          {activeTab === 'details' && (
            <div className="space-y-4 max-w-3xl text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              <p>{product.description}</p>
              <p>
                Every piece is manufactured under strict quality standards, ensuring maximum durability, performance, and aesthetic delight. Packaged securely with authentic verification hologram and user guide.
              </p>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="max-w-2xl rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800">
              <div className="flex py-3 px-4 bg-zinc-50 dark:bg-zinc-900 text-xs">
                <span className="w-1/3 font-bold text-zinc-500">SKU Code</span>
                <span className="w-2/3 font-semibold text-zinc-900 dark:text-white">{product.sku || 'ZOC-PRD-DEFAULT'}</span>
              </div>
              <div className="flex py-3 px-4 text-xs">
                <span className="w-1/3 font-bold text-zinc-500">Category</span>
                <span className="w-2/3 font-semibold text-zinc-900 dark:text-white capitalize">{product.category_slug}</span>
              </div>
              {product.specifications &&
                Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex py-3 px-4 text-xs">
                    <span className="w-1/3 font-bold text-zinc-500">{key}</span>
                    <span className="w-2/3 font-semibold text-zinc-900 dark:text-white">{value}</span>
                  </div>
                ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-6 max-w-3xl">
              <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-black text-zinc-900 dark:text-white">{product.rating}</span>
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-zinc-500 mt-1">Based on {product.review_count} verified customer ratings</p>
                </div>
                <button
                  onClick={() => alert('Review form submitted!')}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md"
                >
                  Write a Review
                </button>
              </div>

              {/* Sample Verified Reviews */}
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-100 dark:border-zinc-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-zinc-900 dark:text-white">Aarav M.</span>
                    <span className="text-[11px] text-zinc-400">Verified Purchase • 3 days ago</span>
                  </div>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-zinc-700 dark:text-zinc-300">
                    Extremely satisfied with the build quality and premium packaging. Fast delivery to Pune within 48 hours!
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products Grid */}
      {relatedProducts.length > 0 && (
        <section className="pt-12 border-t border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-zinc-900 dark:text-white tracking-tight">
              You May Also Like
            </h2>
            <Link
              href="/products"
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              View Full Catalog &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

    </div>
  )
}
