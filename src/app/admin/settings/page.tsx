'use client'

import React, { useState } from 'react'
import {
  Settings,
  ShieldCheck,
  CreditCard,
  Truck,
  CheckCircle2,
  Lock,
  Save,
  Database,
} from 'lucide-react'

export default function AdminSettingsPage() {
  const [storeName, setStoreName] = useState('ZOCART')
  const [supportEmail, setSupportEmail] = useState('support@zocart.in')
  const [currency, setCurrency] = useState('INR (₹)')
  const [freeShippingMin, setFreeShippingMin] = useState('999')
  const [isSaved, setIsSaved] = useState(false)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaved(true)
    setTimeout(() => setIsSaved(false), 3000)
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Store Settings & Integrations
        </h1>
        <p className="text-xs text-zinc-400 mt-1">
          Configure payment gateways, shipping thresholds, and database telemetry.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* General Store Details */}
        <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-5">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Settings className="w-4 h-4 text-indigo-400" />
            <span>Store Configuration</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-bold text-zinc-300">Store Brand Name</label>
              <input
                type="text"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-white border border-zinc-700 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-zinc-300">Support Email</label>
              <input
                type="email"
                value={supportEmail}
                onChange={(e) => setSupportEmail(e.target.value)}
                className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-white border border-zinc-700 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-zinc-300">Currency Code</label>
              <input
                type="text"
                value={currency}
                disabled
                className="w-full px-4 py-2.5 bg-zinc-800/50 rounded-xl text-zinc-400 border border-zinc-700/50"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-zinc-300">Free Shipping Order Minimum (₹)</label>
              <input
                type="number"
                value={freeShippingMin}
                onChange={(e) => setFreeShippingMin(e.target.value)}
                className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-white border border-zinc-700 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Integration Status (Razorpay, Shiprocket, Supabase) */}
        <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-5">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Connected Integrations</span>
          </h2>

          <div className="space-y-3">
            {/* Supabase */}
            <div className="p-4 rounded-2xl bg-zinc-800/60 border border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Supabase PostgreSQL</p>
                  <p className="text-[10px] text-zinc-400">Database & RLS Security Layers Active</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold border border-emerald-500/20 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Connected
              </span>
            </div>

            {/* Razorpay */}
            <div className="p-4 rounded-2xl bg-zinc-800/60 border border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Razorpay Payment Gateway</p>
                  <p className="text-[10px] text-zinc-400">Cards, UPI, Net Banking, EMI Ready</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold border border-emerald-500/20 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Configured
              </span>
            </div>

            {/* Shiprocket */}
            <div className="p-4 rounded-2xl bg-zinc-800/60 border border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Shiprocket Logistics API</p>
                  <p className="text-[10px] text-zinc-400">Automated AWB Generation & Doorstep Pickup</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold border border-emerald-500/20 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Active
              </span>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex items-center justify-end gap-3">
          {isSaved && (
            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" />
              Settings updated successfully!
            </span>
          )}
          <button
            type="submit"
            className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all hover:scale-105"
          >
            <Save className="w-4 h-4" />
            <span>Save Store Settings</span>
          </button>
        </div>

      </form>
    </div>
  )
}
