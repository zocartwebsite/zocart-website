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
      <div className="flex items-center gap-2 text-xs text-[#777777] font-medium">
        <Link href="/" className="hover:text-[#111111] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#111111] font-semibold">Shopping Bag</span>
      </div>

      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-heading font-extrabold text-[#111111] tracking-tight">
          Shopping Bag ({cart.reduce((a, b) => a + b.quantity, 0)})
        </h1>
        {cart.length > 0 && (
          <button
            onClick={clearCart}
            className="text-xs text-[#666666] hover:text-rose-600 font-semibold transition-colors"
          >
            Clear bag
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="py-24 text-center rounded-3xl bg-[#F5F5F5] border border-black/[0.04] p-8 space-y-4">
          <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto text-[#888888]">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-heading font-bold text-[#111111]">
            Your shopping bag is empty
          </h2>
          <p className="text-sm text-[#666666] max-w-sm mx-auto">
            Discover curated electronics, fashion, sneakers, and home essentials.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#111111] hover:bg-black text-white font-semibold text-sm transition-colors"
          >
            <span>Shop Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Items */}
          <div className="lg:col-span-8 space-y-4">
            <div className="px-5 py-3.5 rounded-2xl sm:rounded-full bg-[#F5F5F5] text-xs font-medium text-[#111111] flex items-center gap-2">
              <Truck className="w-4 h-4" />
              {distanceToFreeShipping === 0 ? (
                <span className="font-semibold text-emerald-700">
                  You&apos;ve unlocked free express shipping.
                </span>
              ) : (
                <span>
                  Add <strong>₹{distanceToFreeShipping.toLocaleString('en-IN')}</strong> more for free shipping.
                </span>
              )}
            </div>

            <div className="bg-white rounded-3xl border border-black/[0.06] divide-y divide-black/[0.06] overflow-hidden">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5"
                >
                  <img
                    src={item.product.thumbnail}
                    alt={item.product.title}
                    className="w-24 h-24 rounded-2xl object-cover bg-[#F5F5F5] shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#777777]">
                      {item.product.category_slug?.replace('-', ' ')}
                    </span>
                    <Link
                      href={`/products/${item.product.slug}`}
                      className="block text-base font-heading font-bold text-[#111111] hover:underline line-clamp-1"
                    >
                      {item.product.title}
                    </Link>
                    {item.selectedSize && (
                      <p className="text-xs text-[#666666]">Edition: {item.selectedSize}</p>
                    )}
                    <p className="text-xs font-medium text-[#555555]">
                      ₹{item.product.price.toLocaleString('en-IN')} each
                    </p>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-3">
                    <div className="inline-flex items-center rounded-full bg-[#F5F5F5] px-1.5 py-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-full hover:bg-white flex items-center justify-center text-[#111111]"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-7 text-center text-xs font-bold text-[#111111]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-full hover:bg-white flex items-center justify-center text-[#111111]"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-base font-extrabold text-[#111111]">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-[#888888] hover:text-rose-600 p-1 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-4">
            <div className="p-6 rounded-3xl bg-[#F8F9FA] border border-black/[0.05] space-y-5 sticky top-24">
              <h3 className="text-lg font-heading font-bold text-[#111111]">Order Summary</h3>

              {appliedCoupon ? (
                <div className="flex items-center justify-between px-4 py-2.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs">
                  <div className="flex items-center gap-2 text-emerald-800 font-semibold">
                    <Tag className="w-3.5 h-3.5 text-emerald-600" />
                    <span>
                      {appliedCoupon.code} (-₹{discountAmount.toLocaleString('en-IN')})
                    </span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-emerald-700 hover:text-rose-600 font-semibold underline"
                  >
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
                    className="flex-1 px-4 py-2.5 bg-white rounded-full text-xs uppercase placeholder:normal-case border border-black/[0.1] focus:border-[#111111] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={isApplying}
                    className="px-5 py-2.5 bg-[#EAEAEA] hover:bg-[#DDDDDD] text-[#111111] rounded-full text-xs font-semibold shrink-0 transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}
              {couponMessage && !appliedCoupon && (
                <p className="text-xs text-rose-600 font-medium px-1">{couponMessage}</p>
              )}

              <div className="space-y-2.5 text-xs text-[#666666] border-t border-black/[0.06] pt-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#111111]">
                    ₹{cartSubtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount</span>
                    <span className="font-semibold">-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-semibold text-[#111111]">
                    {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                  </span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-[#111111] pt-3 border-t border-black/[0.08]">
                  <span>Total</span>
                  <span>₹{(finalTotal + shippingFee).toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button
                onClick={() => router.push('/checkout')}
                className="w-full py-3.5 bg-[#111111] hover:bg-black text-white font-semibold text-sm rounded-full flex items-center justify-center gap-2 transition-colors"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="space-y-2 pt-1 text-[11px] text-[#666666]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#111111]" />
                  <span>256-bit SSL encrypted &amp; Razorpay verified</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw className="w-4 h-4 text-[#111111]" />
                  <span>7-day doorstep returns &amp; replacements</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
