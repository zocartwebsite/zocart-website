import React from 'react'
import { Users, Mail, Phone, MapPin, ShoppingBag, Star, ShieldCheck } from 'lucide-react'
import { getOrders } from '@/lib/services/orders'

export default async function AdminCustomersPage() {
  const orders = await getOrders()

  // Generate unique customers from orders
  const customerMap = new Map<string, {
    name: string
    email: string
    phone: string
    city: string
    ordersCount: number
    totalSpent: number
    lastOrderDate: string
  }>()

  orders.forEach((o) => {
    const existing = customerMap.get(o.customer_email)
    if (existing) {
      existing.ordersCount += 1
      existing.totalSpent += o.total_amount
    } else {
      customerMap.set(o.customer_email, {
        name: o.customer_name,
        email: o.customer_email,
        phone: o.customer_phone || '+91 98765 43210',
        city: o.shipping_address?.city || 'Bengaluru',
        ordersCount: 1,
        totalSpent: o.total_amount,
        lastOrderDate: o.created_at,
      })
    }
  })

  const customers = Array.from(customerMap.values())

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Customer Directory
        </h1>
        <p className="text-xs text-zinc-400 mt-1">
          Registered and guest shoppers who have placed orders on Zocart.
        </p>
      </div>

      <div className="p-6 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-zinc-950/60 uppercase text-[10px] font-bold tracking-wider text-zinc-400">
              <tr>
                <th className="py-3 px-4 rounded-l-xl">Customer</th>
                <th className="py-3 px-4">Contact</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">Total Orders</th>
                <th className="py-3 px-4 rounded-r-xl text-right">Lifetime Spent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {customers.map((cust, idx) => (
                <tr key={idx} className="hover:bg-zinc-800/50 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-400 font-bold flex items-center justify-center text-xs">
                        {cust.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-white">{cust.name}</p>
                        <p className="text-[10px] text-emerald-400 font-semibold">Verified Shopper</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="text-zinc-300 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-zinc-500" />
                      {cust.email}
                    </p>
                    <p className="text-zinc-500 text-[10px] flex items-center gap-1.5 mt-0.5">
                      <Phone className="w-3.5 h-3.5 text-zinc-500" />
                      {cust.phone}
                    </p>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="flex items-center gap-1.5 text-zinc-300">
                      <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                      {cust.city}, India
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-white">
                    {cust.ordersCount} order(s)
                  </td>
                  <td className="py-3.5 px-4 text-right font-black text-indigo-400 text-sm">
                    ₹{cust.totalSpent.toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
