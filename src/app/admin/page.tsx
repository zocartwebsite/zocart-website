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
  Calendar,
} from 'lucide-react'
import { getProducts } from '@/lib/services/products'
import { getCategories } from '@/lib/services/categories'
import { getOrders } from '@/lib/services/orders'
import { AnalyticsCharts } from '@/components/admin/analytics-charts'

export default async function AdminDashboardPage() {
  const [products, categories, orders] = await Promise.all([
    getProducts(),
    getCategories(),
    getOrders(),
  ])

  const totalRevenue = orders.reduce((sum, ord) => sum + ord.total_amount, 0)
  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()
  const thisMonthOrders = orders.filter((o) => {
    const d = new Date(o.created_at)
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear
  })
  const thisMonthSales =
    thisMonthOrders.length > 0
      ? thisMonthOrders.reduce((s, o) => s + o.total_amount, 0)
      : totalRevenue
  const activeCustomers = new Set(orders.map((o) => o.customer_email)).size
  const lowStockProducts = products.filter((p) => p.stock <= 20)
  const pendingOrders = orders.filter((o) => o.status === 'pending' || o.status === 'processing')

  const statusBadge: Record<string, string> = {
    delivered: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    processing: 'bg-amber-50 text-amber-700 border-amber-200',
    pending: 'bg-[#F5F5F5] text-[#444444] border-black/[0.08]',
    shipped: 'bg-sky-50 text-sky-700 border-sky-200',
    cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
  }

  return (
    <div className="space-y-6 sm:space-y-8 min-w-0">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold tracking-tight text-[#111111]">
            Store Analytics &amp; Overview
          </h1>
          <p className="text-xs sm:text-sm text-[#666666] mt-1">
            Real-time revenue, orders, customer activity, and inventory alerts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/admin/categories"
            className="px-4 py-2.5 rounded-full bg-white hover:bg-[#F5F5F5] border border-black/[0.08] text-xs font-semibold text-[#111111] transition-colors"
          >
            + Category
          </Link>
          <Link
            href="/admin/products"
            className="px-5 py-2.5 rounded-full bg-[#111111] hover:bg-black text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Product</span>
          </Link>
        </div>
      </div>

      {/* 5 Amazon-Style KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="p-5 rounded-3xl bg-white border border-black/[0.06] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-[#666666]">Total Revenue</span>
            <div className="w-8 h-8 rounded-full bg-[#F5F5F5] flex items-center justify-center text-[#111111] shrink-0">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-heading font-extrabold text-[#111111] truncate">
              ₹{totalRevenue.toLocaleString('en-IN')}
            </h2>
            <p className="text-[11px] font-semibold text-emerald-700 mt-0.5">+18.4% growth</p>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-black/[0.06] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-[#666666]">This Month</span>
            <div className="w-8 h-8 rounded-full bg-[#F5F5F5] flex items-center justify-center text-[#111111] shrink-0">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-heading font-extrabold text-[#111111] truncate">
              ₹{thisMonthSales.toLocaleString('en-IN')}
            </h2>
            <p className="text-[11px] text-[#666666] mt-0.5">
              {thisMonthOrders.length || orders.length} order(s)
            </p>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-black/[0.06] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-[#666666]">Total Orders</span>
            <div className="w-8 h-8 rounded-full bg-[#F5F5F5] flex items-center justify-center text-[#111111] shrink-0">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-heading font-extrabold text-[#111111]">{orders.length}</h2>
            <p className="text-[11px] text-[#666666] mt-0.5">
              <strong className="text-[#111111]">{pendingOrders.length}</strong> pending
            </p>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-black/[0.06] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-[#666666]">Active Customers</span>
            <div className="w-8 h-8 rounded-full bg-[#F5F5F5] flex items-center justify-center text-[#111111] shrink-0">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-heading font-extrabold text-[#111111]">
              {activeCustomers}
            </h2>
            <p className="text-[11px] text-[#666666] mt-0.5">Unique buyers</p>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-black/[0.06] space-y-3 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-[#666666]">Low Stock</span>
            <div className="w-8 h-8 rounded-full bg-[#F5F5F5] flex items-center justify-center text-[#111111] shrink-0">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-heading font-extrabold text-[#111111]">
              {lowStockProducts.length} Items
            </h2>
            <p className="text-[11px] font-semibold text-amber-700 mt-0.5">
              {products.length} total SKUs
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Recharts Analytics */}
      <AnalyticsCharts orders={orders} products={products} categories={categories} />

      {/* Inventory Watch + Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        <div className="lg:col-span-4 p-6 rounded-3xl bg-white border border-black/[0.06] space-y-5 min-w-0">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-base text-[#111111] flex items-center gap-2">
              <Package className="w-4 h-4" />
              <span>Inventory Watch</span>
            </h3>
            <Link
              href="/admin/products"
              className="text-xs font-semibold text-[#111111] hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="space-y-3 divide-y divide-black/[0.05]">
            {products.slice(0, 4).map((p) => (
              <div key={p.id} className="pt-3 first:pt-0 flex items-center gap-3">
                <img
                  src={p.thumbnail}
                  alt={p.title}
                  className="w-11 h-11 rounded-2xl object-cover bg-[#F5F5F5] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-[#111111] truncate">{p.title}</p>
                  <p className="text-[10px] text-[#777777]">
                    {p.sku || 'N/A'} · ₹{p.price.toLocaleString('en-IN')}
                  </p>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] font-semibold shrink-0 ${
                    p.stock <= 20
                      ? 'bg-amber-50 text-amber-700'
                      : 'bg-[#F5F5F5] text-[#111111]'
                  }`}
                >
                  {p.stock} left
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders Table */}
        <div className="lg:col-span-8 rounded-3xl bg-white border border-black/[0.06] overflow-hidden min-w-0">
          <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06]">
            <div>
              <h3 className="font-heading font-bold text-base sm:text-lg text-[#111111]">
                Recent Orders
              </h3>
              <p className="text-xs text-[#666666]">Latest purchases awaiting fulfillment</p>
            </div>
            <Link
              href="/admin/orders"
              className="px-4 py-2 rounded-full bg-[#F5F5F5] hover:bg-[#EAEAEA] text-xs font-semibold text-[#111111] inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Manage</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[600px]">
              <thead className="bg-[#F8F9FA] uppercase text-[10px] font-bold tracking-wider text-[#777777] border-b border-black/[0.05]">
                <tr>
                  <th className="py-3.5 px-5">Order ID</th>
                  <th className="py-3.5 px-4">Customer</th>
                  <th className="py-3.5 px-4">Total</th>
                  <th className="py-3.5 px-4">Payment</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.05]">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-[#F8F9FA] transition-colors">
                    <td className="py-4 px-5 font-bold text-[#111111] whitespace-nowrap">
                      {order.order_number}
                    </td>
                    <td className="py-4 px-4">
                      <p className="font-semibold text-[#111111] whitespace-nowrap">
                        {order.customer_name}
                      </p>
                      <p className="text-[11px] text-[#777777] truncate max-w-[180px]">
                        {order.customer_email}
                      </p>
                    </td>
                    <td className="py-4 px-4 font-bold text-[#111111] whitespace-nowrap">
                      ₹{order.total_amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-4 px-4 uppercase text-[10px] font-bold text-[#666666]">
                      {order.payment_method}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-semibold capitalize border ${
                          statusBadge[order.status] ||
                          'bg-[#F5F5F5] text-[#444444] border-black/[0.08]'
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <Link
                        href="/admin/orders"
                        className="text-xs font-semibold text-[#111111] hover:underline"
                      >
                        Update →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
