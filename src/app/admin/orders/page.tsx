'use client'

import React, { useState, useEffect } from 'react'
import {
  ShoppingBag,
  Truck,
  CheckCircle2,
  Clock,
  AlertTriangle,
  X,
  ExternalLink,
  Search,
  Filter,
} from 'lucide-react'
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

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Order Fulfillment & Tracking
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Manage incoming shipments, update status workflows, and track customer deliveries.
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:max-w-sm">
          <input
            type="text"
            placeholder="Search by order ID, customer name, email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-zinc-800 text-xs rounded-xl text-white placeholder:text-zinc-500 border border-transparent focus:border-indigo-500 focus:outline-none"
          />
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full sm:w-auto px-4 py-2 bg-zinc-800 text-xs font-bold text-zinc-300 rounded-xl border border-zinc-700 focus:outline-none"
          >
            <option value="all">All Statuses ({orders.length})</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="p-6 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-zinc-950/60 uppercase text-[10px] font-bold tracking-wider text-zinc-400">
              <tr>
                <th className="py-3 px-4 rounded-l-xl">Order #</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-4">Payment</th>
                <th className="py-3 px-4">Workflow Status</th>
                <th className="py-3 px-4 rounded-r-xl text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-zinc-800/50 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-white">{order.order_number}</td>
                  <td className="py-3.5 px-4 text-zinc-400">
                    {new Date(order.created_at).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                    })}
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-white">{order.customer_name}</p>
                    <p className="text-[10px] text-zinc-500">{order.shipping_address?.city || 'India'}</p>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-white">
                    ₹{order.total_amount.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3.5 px-4 uppercase text-[10px] font-bold text-zinc-400">
                    {order.payment_method}
                  </td>
                  <td className="py-3.5 px-4">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                      className={`px-3 py-1.5 rounded-xl text-[11px] font-bold uppercase cursor-pointer border focus:outline-none ${
                        order.status === 'delivered'
                          ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800'
                          : order.status === 'shipped'
                          ? 'bg-indigo-950/60 text-indigo-400 border-indigo-800'
                          : order.status === 'processing'
                          ? 'bg-amber-950/60 text-amber-400 border-amber-800'
                          : 'bg-zinc-800 text-zinc-300 border-zinc-700'
                      }`}
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-indigo-400 transition-colors"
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
        <div className="fixed inset-0 z-50 overflow-y-auto animate-in fade-in duration-200">
          <div
            onClick={() => setSelectedOrder(null)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 text-zinc-300">
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                <div>
                  <span className="text-xs font-bold text-zinc-400">Order Details</span>
                  <h3 className="text-xl font-black text-white">{selectedOrder.order_number}</h3>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-2 rounded-xl text-zinc-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Customer & Address */}
              <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-zinc-800/50 border border-zinc-800 text-xs">
                <div>
                  <p className="font-bold text-zinc-400">Customer Info</p>
                  <p className="font-bold text-white mt-1">{selectedOrder.customer_name}</p>
                  <p className="text-zinc-400">{selectedOrder.customer_email}</p>
                  <p className="text-zinc-400">{selectedOrder.customer_phone}</p>
                </div>
                <div>
                  <p className="font-bold text-zinc-400">Shipping Address</p>
                  <p className="text-zinc-300 mt-1">
                    {selectedOrder.shipping_address?.addressLine1}
                  </p>
                  <p className="text-zinc-300">
                    {selectedOrder.shipping_address?.city}, {selectedOrder.shipping_address?.pincode}
                  </p>
                  <p className="text-zinc-300">{selectedOrder.shipping_address?.country}</p>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase text-zinc-400">Purchased Items</p>
                <div className="divide-y divide-zinc-800 border border-zinc-800 rounded-2xl p-4 bg-zinc-950/40">
                  {selectedOrder.items?.map((it, idx) => (
                    <div key={idx} className="flex items-center justify-between py-2 first:pt-0 last:pb-0 text-xs">
                      <div>
                        <p className="font-bold text-white">{it.product_title}</p>
                        <p className="text-[11px] text-zinc-500">
                          Qty: {it.quantity} {it.selected_size && `• ${it.selected_size}`}
                        </p>
                      </div>
                      <span className="font-bold text-white">₹{it.total_price.toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tracking */}
              {selectedOrder.tracking_number && (
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-indigo-950/40 border border-indigo-900 text-xs text-indigo-300">
                  <span className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-indigo-400" />
                    Shiprocket Tracking: <strong>{selectedOrder.tracking_number}</strong>
                  </span>
                  <span className="font-bold text-emerald-400">Express In-Transit</span>
                </div>
              )}

              {/* Status Updater */}
              <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-zinc-400">Update Status:</span>
                  <select
                    value={selectedOrder.status}
                    onChange={(e) => handleStatusChange(selectedOrder.id, e.target.value as OrderStatus)}
                    className="px-3 py-1.5 rounded-xl bg-zinc-800 text-xs font-bold text-white border border-zinc-700"
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                <div className="text-right">
                  <span className="text-xs text-zinc-400">Total: </span>
                  <span className="text-base font-black text-white">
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
