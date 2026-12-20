import React from 'react'
import Link from 'next/link'
import {
  TrendingUp,
  Package,
  ShoppingBag,
  Users,
  AlertTriangle,
  Plus,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Truck,
} from 'lucide-react'
import { getProducts } from '@/lib/services/products'
import { getCategories } from '@/lib/services/categories'
import { getOrders } from '@/lib/services/orders'

export default async function AdminDashboardPage() {
  const [products, categories, orders] = await Promise.all([
    getProducts(),
    getCategories(),
    getOrders(),
  ])

  const totalRevenue = orders.reduce((sum, ord) => sum + ord.total_amount, 0)
  const lowStockProducts = products.filter((p) => p.stock <= 20)
  const pendingOrders = orders.filter((o) => o.status === 'pending' || o.status === 'processing')

  return (
    <div className="space-y-8">
      {/* Title & Quick Add actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Executive Store Overview
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Real-time performance metrics, sales telemetry, and catalog overview.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/categories"
            className="px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-white transition-colors"
          >
            + Add Category
          </Link>
          <Link
            href="/admin/products"
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Total Revenue */}
        <div className="p-6 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-3 relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Total Sales</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              ₹{totalRevenue.toLocaleString('en-IN')}
            </h2>
            <p className="text-[11px] text-emerald-400 font-semibold mt-1 flex items-center gap-1">
              <span>+18.4%</span>
              <span className="text-zinc-500">vs last week</span>
            </p>
          </div>
        </div>

        {/* Total Orders */}
        <div className="p-6 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Total Orders</span>
            <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              {orders.length}
            </h2>
            <p className="text-[11px] text-indigo-400 font-semibold mt-1">
              {pendingOrders.length} pending fulfillment
            </p>
          </div>
        </div>

        {/* Catalog Items */}
        <div className="p-6 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Active Products</span>
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              {products.length}
            </h2>
            <p className="text-[11px] text-zinc-400 font-semibold mt-1">
              Across {categories.length} categories
            </p>
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="p-6 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Inventory Status</span>
            <div className="w-8 h-8 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              {lowStockProducts.length} Items
            </h2>
            <p className="text-[11px] text-rose-400 font-semibold mt-1">
              Require restock attention
            </p>
          </div>
        </div>

      </div>

      {/* Visual Analytics & Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Revenue Performance Chart Mockup (8 cols) */}
        <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-black text-lg text-white">Revenue Performance (Weekly)</h3>
              <p className="text-xs text-zinc-400">Real-time daily transaction breakdown</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">
              +24% Overall Trajectory
            </span>
          </div>

          {/* Bar chart mockup */}
          <div className="h-48 flex items-end gap-3 sm:gap-6 pt-6 border-b border-zinc-800 pb-2">
            {[
              { day: 'Mon', val: 45, label: '₹14,500' },
              { day: 'Tue', val: 68, label: '₹22,000' },
              { day: 'Wed', val: 52, label: '₹18,200' },
              { day: 'Thu', val: 84, label: '₹31,400' },
              { day: 'Fri', val: 95, label: '₹42,800' },
              { day: 'Sat', val: 78, label: '₹28,600' },
              { day: 'Sun', val: 90, label: '₹38,900' },
            ].map((bar, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                <span className="text-[10px] text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {bar.label}
                </span>
                <div
                  className="w-full bg-gradient-to-t from-indigo-600 to-indigo-400 group-hover:from-amber-500 group-hover:to-amber-400 rounded-xl transition-all duration-300"
                  style={{ height: `${bar.val}%` }}
                />
                <span className="text-[11px] font-bold text-zinc-400">{bar.day}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-zinc-400 pt-2">
            <span>Payment Gateway: <strong>Razorpay (Active)</strong></span>
            <span>Fulfillment Partner: <strong>Shiprocket (Connected)</strong></span>
          </div>
        </div>

        {/* Top Products / Low Stock (4 cols) */}
        <div className="lg:col-span-4 p-6 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-base text-white">Inventory Watch</h3>
            <Link href="/admin/products" className="text-xs text-indigo-400 hover:underline">
              View All
            </Link>
          </div>

          <div className="space-y-3 divide-y divide-zinc-800">
            {products.slice(0, 4).map((p) => (
              <div key={p.id} className="pt-3 first:pt-0 flex items-center gap-3">
                <img
                  src={p.thumbnail}
                  alt={p.title}
                  className="w-11 h-11 rounded-xl object-cover border border-zinc-800 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-white truncate">{p.title}</p>
                  <p className="text-[10px] text-zinc-400">
                    SKU: {p.sku || 'N/A'} • ₹{p.price.toLocaleString('en-IN')}
                  </p>
                </div>
                <div className="text-right">
                  <span className={`text-xs font-bold ${p.stock <= 20 ? 'text-amber-400' : 'text-emerald-400'}`}>
                    {p.stock} in stock
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Recent Orders Table */}
      <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-black text-lg text-white">Recent Customer Orders</h3>
            <p className="text-xs text-zinc-400">Live order stream awaiting processing & shipment</p>
          </div>
          <Link
            href="/admin/orders"
            className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-white transition-colors flex items-center gap-1.5"
          >
            <span>Manage Orders</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-zinc-950/60 uppercase text-[10px] font-bold tracking-wider text-zinc-400">
              <tr>
                <th className="py-3 px-4 rounded-l-xl">Order ID</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Items</th>
                <th className="py-3 px-4">Total Amount</th>
                <th className="py-3 px-4">Payment</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 rounded-r-xl text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80">
              {orders.map((order) => {
                const statusBadge: Record<string, string> = {
                  delivered: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
                  processing: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
                  pending: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
                  shipped: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
                }

                return (
                  <tr key={order.id} className="hover:bg-zinc-800/50 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-white">{order.order_number}</td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-white">{order.customer_name}</p>
                      <p className="text-[10px] text-zinc-500">{order.customer_email}</p>
                    </td>
                    <td className="py-3.5 px-4">{order.items?.length || 1} item(s)</td>
                    <td className="py-3.5 px-4 font-bold text-white">
                      ₹{order.total_amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 uppercase text-[10px] font-bold">
                      {order.payment_method}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border ${statusBadge[order.status] || 'bg-zinc-800 text-zinc-400'}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Link
                        href="/admin/orders"
                        className="text-xs font-bold text-indigo-400 hover:text-indigo-300"
                      >
                        Update &rarr;
                      </Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
