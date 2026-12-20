import React from 'react'
import Link from 'next/link'
import { Package, Truck, ChevronRight, LayoutGrid } from 'lucide-react'
import { getOrders } from '@/lib/services/orders'

export default async function AccountPage() {
  const orders = await getOrders()

  const statusClasses: Record<string, string> = {
    delivered: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    processing: 'bg-amber-50 text-amber-700 border-amber-200',
    pending: 'bg-[#F5F5F5] text-[#444444] border-black/[0.08]',
    shipped: 'bg-sky-50 text-sky-700 border-sky-200',
    cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
  }

  return (
    <div className="space-y-8 pb-20 max-w-5xl mx-auto">
      <div className="flex items-center gap-2 text-xs text-[#777777] font-medium">
        <Link href="/" className="hover:text-[#111111] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#111111] font-semibold">My Orders</span>
      </div>

      {/* Clean Profile Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#F5F5F5] border border-black/[0.04] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#111111] flex items-center justify-center font-heading font-extrabold text-lg text-white">
            RS
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-2xl font-heading font-extrabold text-[#111111]">
                Rahul Sharma
              </h1>
              <span className="px-3 py-0.5 rounded-full bg-white border border-black/[0.08] text-[#111111] text-[10px] font-bold uppercase tracking-wider">
                Member
              </span>
            </div>
            <p className="text-xs text-[#666666] mt-0.5">
              rahul.sharma@example.com · Bengaluru, India
            </p>
          </div>
        </div>

        <Link
          href="/admin"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] hover:bg-black text-white text-xs font-semibold transition-colors"
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          <span>Admin Portal</span>
        </Link>
      </div>

      {/* Order History */}
      <div className="space-y-5">
        <h2 className="text-xl font-heading font-extrabold text-[#111111] flex items-center gap-2">
          <Package className="w-5 h-5" />
          <span>Order History ({orders.length})</span>
        </h2>

        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="p-6 rounded-3xl bg-white border border-black/[0.06] space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-black/[0.06]">
                <div>
                  <span className="text-[11px] text-[#777777]">Order Number</span>
                  <p className="text-sm font-bold text-[#111111]">{order.order_number}</p>
                </div>
                <div>
                  <span className="text-[11px] text-[#777777]">Date Placed</span>
                  <p className="text-xs font-medium text-[#333333]">
                    {new Date(order.created_at).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] text-[#777777]">Total</span>
                  <p className="text-sm font-extrabold text-[#111111]">
                    ₹{order.total_amount.toLocaleString('en-IN')}
                  </p>
                </div>
                <span
                  className={`px-3.5 py-1 rounded-full text-[11px] font-semibold capitalize border ${
                    statusClasses[order.status] || 'bg-[#F5F5F5] text-[#444444] border-black/[0.08]'
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <div className="space-y-3">
                {order.items?.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    {item.product_image && (
                      <img
                        src={item.product_image}
                        alt={item.product_title}
                        className="w-14 h-14 rounded-2xl object-cover bg-[#F5F5F5] shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-[#111111] truncate">
                        {item.product_title}
                      </p>
                      <p className="text-[11px] text-[#666666]">
                        Qty: {item.quantity} · ₹{item.price.toLocaleString('en-IN')} each
                      </p>
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-[#111111]">
                      ₹{item.total_price.toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>

              {order.tracking_number && (
                <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between text-xs text-[#666666]">
                  <span className="flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-[#111111]" />
                    Tracking:{' '}
                    <strong className="text-[#111111]">{order.tracking_number}</strong>
                  </span>
                  <span className="text-[#111111] font-semibold">Express Dispatch</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
