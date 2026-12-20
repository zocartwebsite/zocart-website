import React from 'react'
import Link from 'next/link'
import {
  Truck,
  RotateCcw,
  ShieldCheck,
  Headphones,
  Mail,
  ArrowRight,
  Heart,
} from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-300 border-t border-zinc-800/80 pt-16 pb-12 transition-colors">
      {/* Trust Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 border-b border-zinc-800">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0">
              <Truck className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-base">Free Express Delivery</h4>
              <p className="text-xs text-zinc-400 mt-1">On all orders above ₹999 across all India pin codes</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0">
              <RotateCcw className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-base">7-Day Easy Returns</h4>
              <p className="text-xs text-zinc-400 mt-1">Hassle-free doorstep pickup & instant refund policy</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-base">100% Authentic</h4>
              <p className="text-xs text-zinc-400 mt-1">Direct from verified brand partners & authorized distributors</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0">
              <Headphones className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-base">24/7 Dedicated Support</h4>
              <p className="text-xs text-zinc-400 mt-1">Live customer support via WhatsApp, email & phone</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-amber-500 flex items-center justify-center shadow-lg">
                <span className="font-black text-white text-lg">Z</span>
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                ZOCART<span className="text-indigo-400">.</span>
              </span>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              India&apos;s leading modern destination for cutting-edge gadgets, premium streetwear, luxury timepieces, and everyday lifestyle essentials.
            </p>
            <div className="pt-2">
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">Subscribe to Exclusive Drops</p>
              <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed to Zocart VIP drops!'); }} className="flex gap-2 max-w-md">
                <div className="relative flex-1">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    className="w-full bg-zinc-900 text-sm px-4 py-3 rounded-xl border border-zinc-800 focus:border-indigo-500 focus:outline-none text-white placeholder:text-zinc-500"
                  />
                  <Mail className="w-4 h-4 text-zinc-500 absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
                <button
                  type="submit"
                  className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-colors shrink-0 flex items-center gap-1.5 shadow-lg shadow-indigo-600/30"
                >
                  Join
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>

          {/* Shop Categories */}
          <div>
            <h5 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Categories</h5>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li><Link href="/categories/electronics" className="hover:text-white transition-colors">Electronics & Audio</Link></li>
              <li><Link href="/categories/fashion" className="hover:text-white transition-colors">Streetwear & Apparel</Link></li>
              <li><Link href="/categories/footwear" className="hover:text-white transition-colors">Running & Sneakers</Link></li>
              <li><Link href="/categories/home-lifestyle" className="hover:text-white transition-colors">Home & Decor</Link></li>
              <li><Link href="/categories/beauty" className="hover:text-white transition-colors">Beauty & Grooming</Link></li>
              <li><Link href="/categories/watches-jewelry" className="hover:text-white transition-colors">Luxury Watches</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h5 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Customer Care</h5>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li><Link href="/account" className="hover:text-white transition-colors">Track Order</Link></li>
              <li><Link href="/account" className="hover:text-white transition-colors">Shipping & Delivery</Link></li>
              <li><Link href="/account" className="hover:text-white transition-colors">Return Policy</Link></li>
              <li><Link href="/cart" className="hover:text-white transition-colors">Shopping Cart</Link></li>
              <li><Link href="/account" className="hover:text-white transition-colors">Contact Support</Link></li>
            </ul>
          </div>

          {/* Management Portal & Store */}
          <div>
            <h5 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Store Portal</h5>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link href="/admin" className="text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1.5 transition-colors">
                  <ShieldCheck className="w-4 h-4" />
                  Admin Dashboard
                </Link>
              </li>
              <li><Link href="/admin/products" className="hover:text-white transition-colors">Product Manager</Link></li>
              <li><Link href="/admin/categories" className="hover:text-white transition-colors">Category Manager</Link></li>
              <li><Link href="/admin/orders" className="hover:text-white transition-colors">Order Fulfillment</Link></li>
              <li><Link href="/admin/settings" className="hover:text-white transition-colors">Store Settings</Link></li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-zinc-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <p className="flex items-center gap-1">
          © {new Date().getFullYear()} ZOCART India Inc. Built with <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline" /> for next-gen shopping.
        </p>
        <div className="flex items-center gap-6">
          <span>Razorpay Verified</span>
          <span>Shiprocket Integrated</span>
          <span>SSL 256-Bit Encrypted</span>
        </div>
      </div>
    </footer>
  )
}
