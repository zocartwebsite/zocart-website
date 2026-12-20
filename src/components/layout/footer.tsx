'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Truck,
  RotateCcw,
  ShieldCheck,
  Headphones,
  ArrowRight,
  Check,
} from 'lucide-react'

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
    setTimeout(() => setSubscribed(false), 3500)
  }

  return (
    <footer className="bg-[#F8F9FA] text-[#111111] border-t border-black/[0.06] mt-16">
      {/* Minimal Trust Strip */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-black/[0.06]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {[
            {
              icon: ShieldCheck,
              title: 'Secure Payment',
              desc: '256-bit SSL & Razorpay protected checkout',
            },
            {
              icon: RotateCcw,
              title: 'Easy Returns',
              desc: '7-day doorstep pickup & quick refunds',
            },
            {
              icon: Truck,
              title: 'Fast Delivery',
              desc: 'Free express shipping on orders ₹999+',
            },
            {
              icon: Headphones,
              title: '24/7 Support',
              desc: 'Dedicated help via chat, email & phone',
            },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-white border border-black/[0.06] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#111111]" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-[#111111]">{item.title}</h4>
                  <p className="text-xs text-[#666666] mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#111111] flex items-center justify-center">
                <span className="font-heading font-extrabold text-white text-sm">Z</span>
              </div>
              <span className="text-xl font-heading font-extrabold tracking-tight text-[#111111]">
                ZOCART
              </span>
            </Link>
            <p className="text-sm text-[#666666] leading-relaxed max-w-sm">
              Thoughtfully curated electronics, apparel, footwear, home essentials, beauty, and timeless accessories designed for everyday living.
            </p>
            <div className="pt-1 max-w-md">
              <p className="text-xs font-semibold text-[#111111] mb-2.5">
                Get early access to new drops & offers
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 bg-white text-sm px-4 py-2.5 rounded-full border border-black/[0.1] focus:border-[#111111] focus:outline-none text-[#111111] placeholder:text-[#888888]"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#111111] hover:bg-black text-white text-sm font-medium rounded-full transition-all active:scale-95 shrink-0 inline-flex items-center gap-1.5"
                >
                  {subscribed ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Joined</span>
                    </>
                  ) : (
                    <>
                      <span>Join</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-[#111111] mb-4">
              Categories
            </h5>
            <ul className="space-y-2.5 text-sm text-[#666666]">
              <li><Link href="/categories/electronics" className="hover:text-[#111111] transition-colors">Electronics</Link></li>
              <li><Link href="/categories/fashion" className="hover:text-[#111111] transition-colors">Fashion</Link></li>
              <li><Link href="/categories/footwear" className="hover:text-[#111111] transition-colors">Footwear</Link></li>
              <li><Link href="/categories/home-lifestyle" className="hover:text-[#111111] transition-colors">Home &amp; Living</Link></li>
              <li><Link href="/categories/beauty" className="hover:text-[#111111] transition-colors">Beauty</Link></li>
              <li><Link href="/categories/watches-jewelry" className="hover:text-[#111111] transition-colors">Watches</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-[#111111] mb-4">
              Customer Care
            </h5>
            <ul className="space-y-2.5 text-sm text-[#666666]">
              <li><Link href="/account" className="hover:text-[#111111] transition-colors">My Orders</Link></li>
              <li><Link href="/cart" className="hover:text-[#111111] transition-colors">Shopping Cart</Link></li>
              <li><Link href="/products" className="hover:text-[#111111] transition-colors">All Products</Link></li>
              <li><Link href="/categories" className="hover:text-[#111111] transition-colors">Browse Categories</Link></li>
            </ul>
          </div>

          {/* Store Admin */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-[#111111] mb-4">
              Management
            </h5>
            <ul className="space-y-2.5 text-sm text-[#666666]">
              <li><Link href="/admin" className="font-medium text-[#111111] hover:underline">Admin Dashboard</Link></li>
              <li><Link href="/admin/products" className="hover:text-[#111111] transition-colors">Manage Products</Link></li>
              <li><Link href="/admin/banners" className="hover:text-[#111111] transition-colors">Manage Banners</Link></li>
              <li><Link href="/admin/orders" className="hover:text-[#111111] transition-colors">Manage Orders</Link></li>
              <li><Link href="/admin/settings" className="hover:text-[#111111] transition-colors">Store Settings</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-6 border-t border-black/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#777777]">
        <p>© {new Date().getFullYear()} ZOCART. All rights reserved.</p>
        <div className="flex items-center gap-5">
          <span>Razorpay Verified</span>
          <span>Shiprocket Express</span>
          <span>SSL Encrypted</span>
        </div>
      </div>
    </footer>
  )
}
