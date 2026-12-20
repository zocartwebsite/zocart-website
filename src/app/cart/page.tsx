'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Tag,
  Sparkles,
} from 'lucide-react'
import { useStore } from '@/context/store-context'

export default function CartPage() {
  const router = useRouter()
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartSubtotal,
    appliedCoupon,
    couponMessage,
    applyCouponCode,
    removeCoupon,
    discountAmount,
    finalTotal,
    clearCart,
  } = useStore()

  const [couponInput, setCouponInput] = useState('')
  const [isApplying, setIsApplying] = useState(false)

  const freeShippingThreshold = 999
  const distanceToFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal)
  const shippingFee = distanceToFreeShipping === 0 ? 0 : 99

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!couponInput.trim()) return
    setIsApplying(true)
    await applyCouponCode(couponInput.trim())
    setIsApplying(false)
  }

  return (
    <div className="space-y-8 pb-20 max-w-6xl mx-auto">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs text-zinc-500 font-medium">
        <Link href="/" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-zinc-900 dark:text-white font-semibold">Shopping Bag</span>
      </div>

      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
          Shopping Bag ({cart.reduce((a, b) => a + b.quantity, 0)})
        </h1>
        {cart.length > 0 && (
          <button
            onClick={clearCart}
            className="text-xs text-rose-500 hover:text-rose-600 font-semibold transition-colors"
          >
            Clear Bag
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="py-24 text-center rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 p-8 space-y-4">
          <div className="w-20 h-20 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mx-auto text-zinc-400">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Your shopping bag is empty</h2>
          <p className="text-xs text-zinc-500 max-w-sm mx-auto">
            Discover trending electronics, sneakers, hoodies and accessories to fill up your bag.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 transition-all hover:scale-105"
          >
            <span>Explore Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Cart Items (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* Free Delivery Bar */}
            <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900 flex items-center justify-between text-xs font-semibold text-indigo-950 dark:text-indigo-200">
              <span className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                {distanceToFreeShipping === 0 ? (
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                    You have qualified for FREE Express Shipping!
                  </span>
                ) : (
                  <span>
                    Add <strong>₹{distanceToFreeShipping.toLocaleString('en-IN')}</strong> more for FREE delivery
                  </span>
                )}
              </span>
            </div>

            {/* List */}
            <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200/80 dark:border-zinc-800 divide-y divide-zinc-100 dark:divide-zinc-800 overflow-hidden shadow-sm">
              {cart.map((item) => (
                <div key={item.id} className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                  <img
                    src={item.product.thumbnail}
                    alt={item.product.title}
                    className="w-24 h-24 rounded-2xl object-cover border border-zinc-200 dark:border-zinc-800 shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      {item.product.category_slug?.replace('-', ' ')}
                    </span>
                    <Link
                      href={`/products/${item.product.slug}`}
                      className="block text-base font-bold text-zinc-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors line-clamp-1"
                    >
                      {item.product.title}
                    </Link>
                    {item.selectedSize && (
                      <p className="text-xs text-zinc-500">
                        Size / Edition: <strong className="text-zinc-800 dark:text-zinc-200">{item.selectedSize}</strong>
                      </p>
                    )}
                    <p className="text-xs font-semibold text-zinc-900 dark:text-white">
                      ₹{item.product.price.toLocaleString('en-IN')} each
                    </p>
                  </div>

                  {/* Quantity & Price */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-4">
                    <div className="flex items-center border border-zinc-200 dark:border-zinc-700 rounded-xl bg-zinc-50 dark:bg-zinc-800 px-2 py-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-white font-bold text-xs"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-bold text-zinc-900 dark:text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-white font-bold text-xs"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-base font-black text-zinc-900 dark:text-white">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-zinc-400 hover:text-rose-500 p-1 transition-colors"
                        title="Delete item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary Box (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm space-y-6 sticky top-20 transition-all">
              <h3 className="text-lg font-black text-zinc-900 dark:text-white">
                Order Summary
              </h3>

              {/* Coupon Form */}
              <div className="space-y-2">
                {appliedCoupon ? (
                  <div className="flex items-center justify-between p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs">
                    <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold">
                      <Tag className="w-4 h-4 text-emerald-600" />
                      <span>{appliedCoupon.code} (-₹{discountAmount.toLocaleString('en-IN')})</span>
                    </div>
                    <button onClick={removeCoupon} className="text-rose-600 font-bold underline">
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApply} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Coupon (e.g. ZOCART10)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="flex-1 px-3 py-2.5 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-xs uppercase border border-transparent focus:border-indigo-500 focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={isApplying}
                      className="px-4 py-2.5 bg-zinc-900 dark:bg-zinc-700 hover:bg-zinc-800 text-white rounded-xl text-xs font-bold shrink-0 transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponMessage && !appliedCoupon && (
                  <p className="text-xs text-rose-500 font-medium">{couponMessage}</p>
                )}
              </div>

              {/* Breakdown */}
              <div className="space-y-3 text-xs text-zinc-600 dark:text-zinc-400 border-t border-zinc-100 dark:border-zinc-800 pt-4">
                <div className="flex justify-between">
                  <span>Bag Subtotal</span>
                  <span className="font-bold text-zinc-900 dark:text-white">
                    ₹{cartSubtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                    <span>Coupon Discount</span>
                    <span className="font-bold">-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping Fee</span>
                  <span className="font-bold text-zinc-900 dark:text-white">
                    {shippingFee === 0 ? <span className="text-emerald-600 font-bold">FREE</span> : `₹${shippingFee}`}
                  </span>
                </div>
                <div className="flex justify-between text-base font-black text-zinc-900 dark:text-white pt-3 border-t border-zinc-200 dark:border-zinc-800">
                  <span>Total Amount</span>
                  <span className="text-indigo-600 dark:text-indigo-400 text-lg">
                    ₹{(finalTotal + shippingFee).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => router.push('/checkout')}
                className="w-full py-4 bg-gradient-to-r from-indigo-600 via-indigo-500 to-amber-500 hover:opacity-95 text-white font-bold rounded-2xl shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2.5 transition-all hover:scale-[1.01]"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="space-y-2 pt-2 text-[11px] text-zinc-500">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>256-Bit SSL Encrypted & Razorpay Verified</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw className="w-4 h-4 text-indigo-500" />
                  <span>7-Day Doorstep Replacement Guarantee</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  )
}
