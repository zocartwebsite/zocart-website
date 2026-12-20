'use client'

import React, { useState, useEffect } from 'react'
import { Truck, X, Search } from 'lucide-react'
import { Order, OrderStatus } from '@/types'
import { getOrders, updateOrderStatus } from '@/lib/services/orders'

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  useEffect(() => {
    async function load() {
      const data = await getOrders()
      setOrders(data)
    }
    load()
  }, [])

  const handleStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    await updateOrderStatus(orderId, newStatus)
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    )
    if (selectedOrder?.id === orderId) {
      setSelectedOrder((prev) => (prev ? { ...prev, status: newStatus } : null))
    }
  }

  const filtered = orders.filter((o) => {
    const matchSearch =
      o.order_number.toLowerCase().includes(search.toLowerCase()) ||
      o.customer_name.toLowerCase().includes(search.toLowerCase()) ||
      o.customer_email.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || o.status === statusFilter
    return matchSearch && matchStatus
  })

  const statusSelectClasses = (status: OrderStatus) => {
    switch (status) {
      case 'delivered':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200'
      case 'shipped':
        return 'bg-sky-50 text-sky-700 border-sky-200'
      case 'processing':
        return 'bg-amber-50 text-amber-700 border-amber-200'
      case 'cancelled':
        return 'bg-rose-50 text-rose-700 border-rose-200'
      default:
        return 'bg-[#F5F5F5] text-[#333333] border-black/[0.08]'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#111111] tracking-tight">
          Manage Orders
        </h1>
        <p className="text-xs sm:text-sm text-[#666666] mt-1">
          Track shipments, inspect line items, and update fulfillment statuses.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-3xl bg-white border border-black/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:max-w-sm">
          <Search className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search order ID, name, or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#F5F5F5] text-xs rounded-full text-[#111111] placeholder:text-[#888888] border border-transparent focus:border-[#111111]/20 focus:bg-white focus:outline-none"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="w-full sm:w-auto px-4 py-2 bg-[#F5F5F5] text-xs font-semibold text-[#111111] rounded-full border border-transparent focus:outline-none"
        >
          <option value="all">All Statuses ({orders.length})</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Orders Table */}
      <div className="rounded-3xl bg-white border border-black/[0.06] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[640px]">
            <thead className="bg-[#F8F9FA] uppercase text-[10px] font-bold tracking-wider text-[#777777] border-b border-black/[0.05]">
              <tr>
                <th className="py-3.5 px-6">Order #</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Total</th>
                <th className="py-3.5 px-4">Payment</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-6 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.05]">
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-[#F8F9FA] transition-colors">
                  <td className="py-4 px-6 font-bold text-[#111111]">{order.order_number}</td>
                  <td className="py-4 px-4 text-[#666666]">
                    {new Date(order.created_at).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                    })}
                  </td>
                  <td className="py-4 px-4">
                    <p className="font-semibold text-[#111111]">{order.customer_name}</p>
                    <p className="text-[11px] text-[#777777]">
                      {order.shipping_address?.city || 'India'}
                    </p>
                  </td>
                  <td className="py-4 px-4 font-bold text-[#111111]">
                    ₹{order.total_amount.toLocaleString('en-IN')}
                  </td>
                  <td className="py-4 px-4 uppercase text-[10px] font-bold text-[#666666]">
                    {order.payment_method}
                  </td>
                  <td className="py-4 px-4">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold capitalize cursor-pointer border focus:outline-none ${statusSelectClasses(
                        order.status
                      )}`}
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="px-4 py-1.5 rounded-full bg-[#F5F5F5] hover:bg-[#111111] text-[#111111] hover:text-white text-xs font-semibold transition-colors"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div
            onClick={() => setSelectedOrder(null)}
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
          />

          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative w-full max-w-2xl bg-white border border-black/[0.06] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-black/[0.06]">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#777777]">
                    Order Details
                  </span>
                  <h3 className="text-xl font-heading font-extrabold text-[#111111]">
                    {selectedOrder.order_number}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="w-9 h-9 rounded-full hover:bg-[#F5F5F5] flex items-center justify-center text-[#555555]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-[#F5F5F5] text-xs">
                <div>
                  <p className="font-bold text-[#777777] uppercase text-[10px] tracking-wider">
                    Customer
                  </p>
                  <p className="font-bold text-[#111111] mt-1">{selectedOrder.customer_name}</p>
                  <p className="text-[#555555]">{selectedOrder.customer_email}</p>
                  <p className="text-[#555555]">{selectedOrder.customer_phone}</p>
                </div>
                <div>
                  <p className="font-bold text-[#777777] uppercase text-[10px] tracking-wider">
                    Shipping Address
                  </p>
                  <p className="text-[#333333] mt-1">
                    {selectedOrder.shipping_address?.addressLine1}
                  </p>
                  <p className="text-[#333333]">
                    {selectedOrder.shipping_address?.city}, {selectedOrder.shipping_address?.pincode}
                  </p>
                  <p className="text-[#333333]">{selectedOrder.shipping_address?.country}</p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#777777]">
                  Items
                </p>
                <div className="divide-y divide-black/[0.06] border border-black/[0.06] rounded-2xl p-4 bg-white">
                  {selectedOrder.items?.map((it, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-[#111111]">{it.product_title}</p>
                        <p className="text-[11px] text-[#777777]">
                          Qty: {it.quantity} {it.selected_size && `· ${it.selected_size}`}
                        </p>
                      </div>
                      <span className="font-bold text-[#111111]">
                        ₹{it.total_price.toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {selectedOrder.tracking_number && (
                <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-[#F8F9FA] border border-black/[0.05] text-xs text-[#111111]">
                  <span className="flex items-center gap-2">
                    <Truck className="w-4 h-4" />
                    Tracking: <strong>{selectedOrder.tracking_number}</strong>
                  </span>
                  <span className="font-semibold text-emerald-700">In Transit</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-black/[0.06]">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-semibold text-[#666666]">Status:</span>
                  <select
                    value={selectedOrder.status}
                    onChange={(e) =>
                      handleStatusChange(selectedOrder.id, e.target.value as OrderStatus)
                    }
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize border focus:outline-none ${statusSelectClasses(
                      selectedOrder.status
                    )}`}
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                <div>
                  <span className="text-xs text-[#666666]">Total: </span>
                  <span className="text-lg font-heading font-extrabold text-[#111111]">
                    ₹{selectedOrder.total_amount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
