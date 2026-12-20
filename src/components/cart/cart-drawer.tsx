'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Tag,
  CheckCircle2,
  Truck,
} from 'lucide-react'
import { useStore } from '@/context/store-context'
import { EASE_PREMIUM } from '@/components/ui/motion'

export function CartDrawer() {
  const router = useRouter()
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    cartSubtotal,
    appliedCoupon,
    couponMessage,
    applyCouponCode,
    removeCoupon,
    discountAmount,
    finalTotal,
  } = useStore()

  const [couponInput, setCouponInput] = useState('')
  const [isApplying, setIsApplying] = useState(false)

  const freeShippingThreshold = 999
  const distanceToFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal)
  const freeShippingProgress = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100)

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!couponInput.trim()) return
    setIsApplying(true)
    await applyCouponCode(couponInput.trim())
    setIsApplying(false)
  }

  const handleProceedToCheckout = () => {
    setIsCartOpen(false)
    router.push('/checkout')
  }

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Dimmed Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-8">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.32, ease: EASE_PREMIUM }}
              className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-black/[0.06]"
            >
              {/* Header */}
              <div className="px-6 py-5 border-b border-black/[0.06] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-5 h-5 text-[#111111]" />
                  <h3 className="font-heading font-bold text-lg text-[#111111]">
                    Your Bag ({cart.reduce((a, b) => a + b.quantity, 0)})
                  </h3>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-[#666666] hover:text-[#111111] hover:bg-[#F5F5F5] transition-colors"
                  aria-label="Close cart"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Free Shipping Progress */}
              <div className="px-6 py-3.5 bg-[#F8F9FA] border-b border-black/[0.05]">
                <div className="flex items-center justify-between text-xs font-medium text-[#111111] mb-2">
                  <span className="flex items-center gap-1.5">
                    {distanceToFreeShipping === 0 ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span className="font-semibold text-emerald-700">
                          Free express shipping unlocked
                        </span>
                      </>
                    ) : (
                      <>
                        <Truck className="w-4 h-4 text-[#111111]" />
                        <span>
                          Add <strong>₹{distanceToFreeShipping.toLocaleString('en-IN')}</strong> for free shipping
                        </span>
                      </>
                    )}
                  </span>
                  <span className="text-[#777777]">{Math.round(freeShippingProgress)}%</span>
                </div>
                <div className="w-full h-1.5 bg-black/[0.08] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#111111] rounded-full transition-all duration-500"
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6">
                    <div className="w-16 h-16 rounded-full bg-[#F5F5F5] flex items-center justify-center mb-4">
                      <ShoppingBag className="w-7 h-7 text-[#888888]" />
                    </div>
                    <h4 className="text-base font-heading font-bold text-[#111111] mb-1">
                      Your bag is empty
                    </h4>
                    <p className="text-xs text-[#666666] max-w-xs mb-6">
                      Explore our latest arrivals and add items you love.
                    </p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="px-6 py-2.5 rounded-full bg-[#111111] hover:bg-black text-white text-xs font-semibold transition-colors"
                    >
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 p-3 rounded-2xl bg-[#F5F5F5] border border-black/[0.04]"
                    >
                      <img
                        src={item.product.thumbnail}
                        alt={item.product.title}
                        className="w-20 h-20 rounded-xl object-cover bg-white shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/products/${item.product.slug}`}
                              onClick={() => setIsCartOpen(false)}
                              className="text-sm font-semibold text-[#111111] hover:underline line-clamp-1"
                            >
                              {item.product.title}
                            </Link>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-[#888888] hover:text-rose-600 transition-colors p-0.5"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          {item.selectedSize && (
                            <p className="text-[11px] text-[#666666] mt-0.5">
                              {item.selectedSize}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <div className="inline-flex items-center rounded-full bg-white border border-black/[0.08] px-1 py-0.5">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-6 h-6 rounded-full flex items-center justify-center text-[#555555] hover:text-[#111111]"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-6 text-center text-xs font-bold text-[#111111]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-6 h-6 rounded-full flex items-center justify-center text-[#555555] hover:text-[#111111]"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-sm font-bold text-[#111111]">
                            ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              {cart.length > 0 && (
                <div className="px-6 py-5 border-t border-black/[0.06] bg-[#F8F9FA] space-y-4">
                  {/* Coupon */}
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
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Promo code (e.g. ZOCART10)"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        className="flex-1 px-4 py-2.5 bg-white rounded-full border border-black/[0.1] text-xs text-[#111111] uppercase placeholder:normal-case focus:outline-none focus:border-[#111111]"
                      />
                      <button
                        type="submit"
                        disabled={isApplying}
                        className="px-5 py-2.5 bg-[#EAEAEA] hover:bg-[#DDDDDD] text-[#111111] rounded-full text-xs font-semibold shrink-0 transition-colors disabled:opacity-50"
                      >
                        Apply
                      </button>
                    </form>
                  )}
                  {couponMessage && !appliedCoupon && (
                    <p className="text-xs text-rose-600 font-medium px-1">{couponMessage}</p>
                  )}

                  {/* Summary */}
                  <div className="space-y-1.5 text-xs text-[#666666]">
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
                        {distanceToFreeShipping === 0 ? 'FREE' : '₹99'}
                      </span>
                    </div>
                    <div className="flex justify-between text-base font-extrabold text-[#111111] pt-2.5 border-t border-black/[0.08]">
                      <span>Total</span>
                      <span>
                        ₹{(finalTotal + (distanceToFreeShipping === 0 ? 0 : 99)).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  {/* Checkout CTA */}
                  <div className="space-y-2">
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={handleProceedToCheckout}
                      className="w-full py-3.5 bg-[#111111] hover:bg-black text-white font-semibold text-sm rounded-full flex items-center justify-center gap-2 transition-colors"
                    >
                      <span>Checkout</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                    <Link
                      href="/cart"
                      onClick={() => setIsCartOpen(false)}
                      className="block text-center text-xs font-medium text-[#666666] hover:text-[#111111] transition-colors py-1"
                    >
                      View full shopping bag
                    </Link>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  )
}
