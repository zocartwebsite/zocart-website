'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  Truck,
  ArrowRight,
  ChevronRight,
  Lock,
  Wallet,
  Building,
  Check,
} from 'lucide-react'
import { useStore } from '@/context/store-context'
import { createOrder } from '@/lib/services/orders'
import { PaymentMethod, ShippingAddress } from '@/types'

export default function CheckoutPage() {
  const router = useRouter()
  const {
    cart,
    cartSubtotal,
    appliedCoupon,
    discountAmount,
    finalTotal,
    clearCart,
  } = useStore()

  const [formData, setFormData] = useState<ShippingAddress>({
    fullName: '',
    email: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: 'Karnataka',
    pincode: '',
    country: 'India',
  })

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('razorpay')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [createdOrderNumber, setCreatedOrderNumber] = useState('')

  const freeShippingThreshold = 999
  const shippingFee = cartSubtotal >= freeShippingThreshold ? 0 : 99
  const orderTotal = finalTotal + shippingFee

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const orderItems = cart.map((item) => ({
      product_id: item.product.id,
      product_title: item.product.title,
      product_image: item.product.thumbnail,
      price: item.product.price,
      quantity: item.quantity,
      total_price: item.product.price * item.quantity,
      selected_size: item.selectedSize,
    }))

    const res = await createOrder({
      customer_name: formData.fullName,
      customer_email: formData.email,
      customer_phone: formData.phone,
      shipping_address: formData,
      subtotal: cartSubtotal,
      discount_amount: discountAmount,
      shipping_fee: shippingFee,
      total_amount: orderTotal,
      payment_method: paymentMethod,
      items: orderItems,
    })

    setIsSubmitting(false)

    if (res.data) {
      setCreatedOrderNumber(res.data.order_number)
      setIsSuccess(true)
      clearCart()
    }
  }

  if (isSuccess) {
    return (
      <div className="py-16 max-w-2xl mx-auto text-center space-y-6 animate-in zoom-in-95 duration-300">
        <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-950/60 rounded-full flex items-center justify-center mx-auto text-emerald-600 dark:text-emerald-400 shadow-xl shadow-emerald-500/10">
          <CheckCircle2 className="w-12 h-12" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Payment & Order Confirmed
          </span>
          <h1 className="text-3xl font-black text-zinc-900 dark:text-white">
            Thank you for your order!
          </h1>
          <p className="text-sm text-zinc-500 max-w-md mx-auto">
            Your order <strong className="text-zinc-900 dark:text-white">{createdOrderNumber}</strong> has been received and is being processed for express dispatch.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-left space-y-3">
          <div className="flex justify-between text-xs pb-3 border-b border-zinc-100 dark:border-zinc-800">
            <span className="text-zinc-500">Delivering to:</span>
            <span className="font-bold text-zinc-900 dark:text-white">{formData.fullName} ({formData.city}, {formData.pincode})</span>
          </div>
          <div className="flex justify-between text-xs pb-3 border-b border-zinc-100 dark:border-zinc-800">
            <span className="text-zinc-500">Payment Status:</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400 uppercase">
              {paymentMethod === 'cod' ? 'Cash on Delivery' : 'Paid Online (Razorpay)'}
            </span>
          </div>
          <div className="flex justify-between text-sm font-black pt-1">
            <span>Total Paid:</span>
            <span className="text-indigo-600 dark:text-indigo-400">₹{orderTotal.toLocaleString('en-IN')}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
          <Link
            href="/account"
            className="px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all"
          >
            Track Order Status
          </Link>
          <Link
            href="/products"
            className="px-6 py-3.5 rounded-2xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 text-zinc-900 dark:text-white text-xs font-bold transition-all"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Your cart is empty</h2>
        <p className="text-xs text-zinc-500">Add items to your cart before proceeding to checkout.</p>
        <Link
          href="/products"
          className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-xl text-xs font-bold"
        >
          Browse Products
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-8 pb-20 max-w-6xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-zinc-500 font-medium">
        <Link href="/" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/cart" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
          Bag
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-zinc-900 dark:text-white font-semibold">Secure Checkout</span>
      </div>

      <div className="flex items-center gap-2">
        <Lock className="w-6 h-6 text-indigo-600" />
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
          Express Checkout
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Shipping & Payment Forms (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Shipping Address */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-100 dark:border-zinc-800">
              <h2 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <Truck className="w-4 h-4 text-indigo-600" />
                <span>1. Shipping Information</span>
              </h2>
              <span className="text-xs text-zinc-400 font-medium">Step 1 of 2</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 space-y-1.5">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="rahul@example.com"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Street Address *</label>
                <input
                  type="text"
                  required
                  placeholder="Flat 402, Building / Apartment Name, Street"
                  name="addressLine1"
                  value={formData.addressLine1}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">City *</label>
                <input
                  type="text"
                  required
                  placeholder="Bengaluru"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">PIN Code *</label>
                <input
                  type="text"
                  required
                  placeholder="560038"
                  maxLength={6}
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-100 dark:border-zinc-800">
              <h2 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-indigo-600" />
                <span>2. Payment Method</span>
              </h2>
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                100% Secure
              </span>
            </div>

            <div className="space-y-3">
              {/* Razorpay Online */}
              <label
                onClick={() => setPaymentMethod('razorpay')}
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'razorpay'
                    ? 'border-indigo-600 bg-indigo-50/60 dark:bg-indigo-950/40 ring-2 ring-indigo-600/20'
                    : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full border-2 border-indigo-600 flex items-center justify-center">
                    {paymentMethod === 'razorpay' && <div className="w-2.5 h-2.5 rounded-full bg-indigo-600" />}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-zinc-900 dark:text-white">
                      Razorpay (Cards, UPI, NetBanking, Wallets)
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      Google Pay, PhonePe, Paytm, Visa, Mastercard, RuPay
                    </p>
                  </div>
                </div>
                <CreditCard className="w-5 h-5 text-indigo-600" />
              </label>

              {/* Cash On Delivery */}
              <label
                onClick={() => setPaymentMethod('cod')}
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-indigo-600 bg-indigo-50/60 dark:bg-indigo-950/40 ring-2 ring-indigo-600/20'
                    : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full border-2 border-indigo-600 flex items-center justify-center">
                    {paymentMethod === 'cod' && <div className="w-2.5 h-2.5 rounded-full bg-indigo-600" />}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-zinc-900 dark:text-white">
                      Cash on Delivery (COD)
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      Pay cash or scan UPI upon doorstep package delivery
                    </p>
                  </div>
                </div>
                <Building className="w-5 h-5 text-zinc-500" />
              </label>
            </div>
          </div>

        </div>

        {/* Right: Order Review & Submit (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm space-y-5 sticky top-20 transition-all">
            <h3 className="text-base font-black text-zinc-900 dark:text-white">
              Order Review ({cart.reduce((a, b) => a + b.quantity, 0)} items)
            </h3>

            {/* Item Previews */}
            <div className="max-h-60 overflow-y-auto space-y-3 divide-y divide-zinc-100 dark:divide-zinc-800 pr-1">
              {cart.map((item) => (
                <div key={item.id} className="pt-3 first:pt-0 flex items-center gap-3">
                  <img
                    src={item.product.thumbnail}
                    alt={item.product.title}
                    className="w-12 h-12 rounded-xl object-cover border border-zinc-200 dark:border-zinc-800 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                      {item.product.title}
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      Qty: {item.quantity} {item.selectedSize && `• ${item.selectedSize}`}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-zinc-900 dark:text-white">
                    ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="space-y-2.5 text-xs text-zinc-600 dark:text-zinc-400 border-t border-zinc-100 dark:border-zinc-800 pt-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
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
                <span>Shipping Charges</span>
                <span className="font-bold text-zinc-900 dark:text-white">
                  {shippingFee === 0 ? <span className="text-emerald-600 font-bold">FREE</span> : `₹${shippingFee}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-black text-zinc-900 dark:text-white pt-3 border-t border-zinc-200 dark:border-zinc-800">
                <span>Total Payable</span>
                <span className="text-indigo-600 dark:text-indigo-400 text-xl">
                  ₹{orderTotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-gradient-to-r from-indigo-600 via-indigo-500 to-amber-500 hover:opacity-95 text-white font-bold rounded-2xl shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2.5 transition-all disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Processing Order...</span>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Place Order • ₹{orderTotal.toLocaleString('en-IN')}</span>
                </>
              )}
            </button>

            <p className="text-[11px] text-zinc-400 text-center leading-relaxed">
              By placing this order, you agree to Zocart&apos;s Terms of Service and 7-day return policy.
            </p>
          </div>
        </div>

      </form>
    </div>
  )
}
