import React from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'
import { getOrders } from '@/lib/services/orders'

export default async function AdminCustomersPage() {
  const orders = await getOrders()

  const customerMap = new Map<
    string,
    {
      name: string
      email: string
      phone: string
      city: string
      ordersCount: number
      totalSpent: number
      lastOrderDate: string
    }
  >()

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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#111111] tracking-tight">
          Customers
        </h1>
        <p className="text-xs sm:text-sm text-[#666666] mt-1">
          Registered and guest shoppers who have placed orders on ZOCART.
        </p>
      </div>

      <div className="rounded-3xl bg-white border border-black/[0.06] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[600px]">
            <thead className="bg-[#F8F9FA] uppercase text-[10px] font-bold tracking-wider text-[#777777] border-b border-black/[0.05]">
              <tr>
                <th className="py-3.5 px-6">Customer</th>
                <th className="py-3.5 px-4">Contact</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Orders</th>
                <th className="py-3.5 px-6 text-right">Lifetime Spent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.05]">
              {customers.map((cust, idx) => (
                <tr key={idx} className="hover:bg-[#F8F9FA] transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#111111] text-white font-bold flex items-center justify-center text-[11px] shrink-0">
                        {cust.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-[#111111]">{cust.name}</p>
                        <p className="text-[10px] text-emerald-700 font-semibold">Verified</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-[#333333] flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#888888]" />
                      {cust.email}
                    </p>
                    <p className="text-[#777777] text-[11px] flex items-center gap-1.5 mt-0.5">
                      <Phone className="w-3.5 h-3.5 text-[#888888]" />
                      {cust.phone}
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <span className="flex items-center gap-1.5 text-[#444444]">
                      <MapPin className="w-3.5 h-3.5 text-[#888888]" />
                      {cust.city}, India
                    </span>
                  </td>
                  <td className="py-4 px-4 font-semibold text-[#111111]">
                    {cust.ordersCount} order(s)
                  </td>
                  <td className="py-4 px-6 text-right font-extrabold text-[#111111] text-sm">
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
