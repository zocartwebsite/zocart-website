import React from 'react'
import Link from 'next/link'
import {
  User,
  Package,
  Heart,
  Clock,
  CheckCircle2,
  Truck,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react'
import { getOrders } from '@/lib/services/orders'

export default async function AccountPage() {
  const orders = await getOrders()

  return (
    <div className="space-y-8 pb-20 max-w-5xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-zinc-500 font-medium">
        <Link href="/" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-zinc-900 dark:text-white font-semibold">My Account</span>
      </div>

      {/* User Header Profile */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-zinc-900 via-zinc-950 to-indigo-950 text-white border border-zinc-800 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-500 to-amber-500 flex items-center justify-center font-black text-2xl text-white shadow-lg">
            RS
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black">Rahul Sharma</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/30 text-indigo-300 text-[10px] font-bold border border-indigo-400/30">
                VIP Member
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">rahul.sharma@example.com • Bengaluru, India</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin"
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
            <span>Store Admin Portal</span>
          </Link>
        </div>
      </div>

      {/* Recent Orders List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
            <Package className="w-5 h-5 text-indigo-600" />
            <span>Order History & Tracking ({orders.length})</span>
          </h2>
        </div>

        <div className="space-y-4">
          {orders.map((order) => {
            const statusColors: Record<string, string> = {
              delivered: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
              processing: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800',
              pending: 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-800',
              shipped: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800',
              cancelled: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-800',
            }

            return (
              <div
                key={order.id}
                className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-100 dark:border-zinc-800">
                  <div>
                    <span className="text-xs text-zinc-400 font-medium">Order Number</span>
                    <p className="text-sm font-black text-zinc-900 dark:text-white">{order.order_number}</p>
                  </div>
                  <div>
                    <span className="text-xs text-zinc-400 font-medium">Date Placed</span>
                    <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                      {new Date(order.created_at).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-zinc-400 font-medium">Total Amount</span>
                    <p className="text-sm font-black text-indigo-600 dark:text-indigo-400">
                      ₹{order.total_amount.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${statusColors[order.status] || 'bg-zinc-100 text-zinc-700'}`}>
                      {order.status}
                    </span>
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-3">
                  {order.items?.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      {item.product_image && (
                        <img
                          src={item.product_image}
                          alt={item.product_title}
                          className="w-14 h-14 rounded-xl object-cover border border-zinc-200 dark:border-zinc-800 shrink-0"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                          {item.product_title}
                        </p>
                        <p className="text-[11px] text-zinc-500">
                          Qty: {item.quantity} • ₹{item.price.toLocaleString('en-IN')} each
                        </p>
                      </div>
                      <span className="text-xs font-bold text-zinc-900 dark:text-white">
                        ₹{item.total_price.toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Tracking & Details */}
                {order.tracking_number && (
                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-500">
                    <span className="flex items-center gap-1.5">
                      <Truck className="w-4 h-4 text-indigo-500" />
                      Shiprocket Tracking: <strong className="text-zinc-800 dark:text-zinc-200">{order.tracking_number}</strong>
                    </span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline cursor-pointer">
                      Track Package &rarr;
                    </span>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
