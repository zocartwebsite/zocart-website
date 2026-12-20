'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  Truck,
  ChevronRight,
  Lock,
  Building,
} from 'lucide-react'
import { useStore } from '@/context/store-context'
import { createOrder } from '@/lib/services/orders'
import { PaymentMethod, ShippingAddress } from '@/types'

export default function CheckoutPage() {
  useRouter()
  const {
    cart,
    cartSubtotal,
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
      <div className="py-16 max-w-xl mx-auto text-center space-y-6">
        <div className="w-16 h-16 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center mx-auto text-emerald-600">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <div className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
            Order Confirmed
          </span>
          <h1 className="text-3xl font-heading font-extrabold text-[#111111]">
            Thank you for your order
          </h1>
          <p className="text-sm text-[#666666] max-w-md mx-auto">
            Your order <strong className="text-[#111111]">{createdOrderNumber}</strong> has been received and is being prepared for dispatch.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-[#F5F5F5] text-left space-y-3 text-xs">
          <div className="flex justify-between pb-3 border-b border-black/[0.06]">
            <span className="text-[#666666]">Delivering to</span>
            <span className="font-semibold text-[#111111]">
              {formData.fullName} ({formData.city}, {formData.pincode})
            </span>
          </div>
          <div className="flex justify-between pb-3 border-b border-black/[0.06]">
            <span className="text-[#666666]">Payment Method</span>
            <span className="font-semibold text-[#111111] uppercase">
              {paymentMethod === 'cod' ? 'Cash on Delivery' : 'Paid Online (Razorpay)'}
            </span>
          </div>
          <div className="flex justify-between text-sm font-extrabold pt-1 text-[#111111]">
            <span>Total Paid</span>
            <span>₹{orderTotal.toLocaleString('en-IN')}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            href="/account"
            className="px-7 py-3 rounded-full bg-[#111111] hover:bg-black text-white text-xs font-semibold transition-colors"
          >
            Track Order
          </Link>
          <Link
            href="/products"
            className="px-7 py-3 rounded-full bg-[#F5F5F5] hover:bg-[#EAEAEA] text-[#111111] text-xs font-semibold transition-colors"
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
        <h2 className="text-2xl font-heading font-bold text-[#111111]">Your cart is empty</h2>
        <p className="text-sm text-[#666666]">Add items to your cart before checking out.</p>
        <Link
          href="/products"
          className="inline-block px-7 py-3 bg-[#111111] text-white rounded-full text-xs font-semibold"
        >
          Browse Products
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-8 pb-20 max-w-6xl mx-auto">
      <div className="flex items-center gap-2 text-xs text-[#777777] font-medium">
        <Link href="/" className="hover:text-[#111111] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/cart" className="hover:text-[#111111] transition-colors">
          Bag
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#111111] font-semibold">Checkout</span>
      </div>

      <div className="flex items-center gap-2.5">
        <Lock className="w-5 h-5 text-[#111111]" />
        <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#111111] tracking-tight">
          Secure Checkout
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          {/* Shipping Info */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-black/[0.06] space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-black/[0.06]">
              <h2 className="text-base font-heading font-bold text-[#111111] flex items-center gap-2">
                <Truck className="w-4 h-4" />
                <span>1. Shipping Information</span>
              </h2>
              <span className="text-xs text-[#777777]">Step 1 of 2</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 space-y-1.5">
                <label className="text-xs font-semibold text-[#111111]">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F8F9FA] text-xs rounded-2xl border border-black/[0.08] focus:border-[#111111] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#111111]">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="rahul@example.com"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F8F9FA] text-xs rounded-2xl border border-black/[0.08] focus:border-[#111111] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#111111]">Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F8F9FA] text-xs rounded-2xl border border-black/[0.08] focus:border-[#111111] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <label className="text-xs font-semibold text-[#111111]">Street Address *</label>
                <input
                  type="text"
                  required
                  placeholder="Flat 402, Building / Apartment Name, Street"
                  name="addressLine1"
                  value={formData.addressLine1}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F8F9FA] text-xs rounded-2xl border border-black/[0.08] focus:border-[#111111] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#111111]">City *</label>
                <input
                  type="text"
                  required
                  placeholder="Bengaluru"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F8F9FA] text-xs rounded-2xl border border-black/[0.08] focus:border-[#111111] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#111111]">PIN Code *</label>
                <input
                  type="text"
                  required
                  placeholder="560038"
                  maxLength={6}
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F8F9FA] text-xs rounded-2xl border border-black/[0.08] focus:border-[#111111] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-black/[0.06] space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-black/[0.06]">
              <h2 className="text-base font-heading font-bold text-[#111111] flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                <span>2. Payment Method</span>
              </h2>
              <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Secure
              </span>
            </div>

            <div className="space-y-3">
              <label
                onClick={() => setPaymentMethod('razorpay')}
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'razorpay'
                    ? 'border-[#111111] bg-[#F5F5F5]'
                    : 'border-black/[0.08] hover:bg-[#F8F9FA]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full border-2 border-[#111111] flex items-center justify-center">
                    {paymentMethod === 'razorpay' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-[#111111]" />
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#111111]">
                      Razorpay (Cards, UPI, NetBanking, Wallets)
                    </p>
                    <p className="text-[11px] text-[#666666]">
                      Google Pay, PhonePe, Paytm, Visa, Mastercard, RuPay
                    </p>
                  </div>
                </div>
                <CreditCard className="w-5 h-5 text-[#111111]" />
              </label>

              <label
                onClick={() => setPaymentMethod('cod')}
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-[#111111] bg-[#F5F5F5]'
                    : 'border-black/[0.08] hover:bg-[#F8F9FA]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full border-2 border-[#111111] flex items-center justify-center">
                    {paymentMethod === 'cod' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-[#111111]" />
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#111111]">Cash on Delivery (COD)</p>
                    <p className="text-[11px] text-[#666666]">
                      Pay cash or UPI on doorstep delivery
                    </p>
                  </div>
                </div>
                <Building className="w-5 h-5 text-[#555555]" />
              </label>
            </div>
          </div>
        </div>

        {/* Order Review */}
        <div className="lg:col-span-5">
          <div className="p-6 rounded-3xl bg-[#F8F9FA] border border-black/[0.05] space-y-5 sticky top-24">
            <h3 className="text-base font-heading font-bold text-[#111111]">
              Order Review ({cart.reduce((a, b) => a + b.quantity, 0)} items)
            </h3>

            <div className="max-h-60 overflow-y-auto space-y-3 divide-y divide-black/[0.06] pr-1">
              {cart.map((item) => (
                <div key={item.id} className="pt-3 first:pt-0 flex items-center gap-3">
                  <img
                    src={item.product.thumbnail}
                    alt={item.product.title}
                    className="w-12 h-12 rounded-xl object-cover bg-white shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-[#111111] truncate">
                      {item.product.title}
                    </p>
                    <p className="text-[11px] text-[#666666]">
                      Qty: {item.quantity} {item.selectedSize && `· ${item.selectedSize}`}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#111111]">
                    ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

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
                <span>₹{orderTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-[#111111] hover:bg-black text-white font-semibold text-sm rounded-full flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Processing Order...</span>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Place Order · ₹{orderTotal.toLocaleString('en-IN')}</span>
                </>
              )}
            </button>

            <p className="text-[11px] text-[#777777] text-center">
              Protected by ZOCART 7-day return policy &amp; encrypted checkout.
            </p>
          </div>
        </div>
      </form>
    </div>
  )
}
