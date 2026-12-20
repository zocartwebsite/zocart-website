import React from 'react'
import Link from 'next/link'
import { AdminSidebar } from '@/components/admin/admin-sidebar'
import { Bell, Search, User, ShieldCheck } from 'lucide-react'

export const metadata = {
  title: 'Admin Dashboard | ZOCART Control Center',
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Admin Content */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Admin Top Navbar */}
        <header className="h-16 border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-zinc-400">
              Environment: <strong className="text-emerald-400">Live / Supabase Connected</strong>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              target="_blank"
              className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-300 transition-colors"
            >
              View Live Store &rarr;
            </Link>

            <div className="flex items-center gap-3 pl-3 border-l border-zinc-800">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-amber-500 flex items-center justify-center text-xs font-bold text-white shadow-md">
                AD
              </div>
              <div className="hidden sm:block text-left text-xs">
                <p className="font-bold text-white">Administrator</p>
                <p className="text-[10px] text-zinc-400">Store Manager</p>
              </div>
            </div>
          </div>
        </header>

        {/* Admin Page Body */}
        <main className="flex-1 p-6 sm:p-8 overflow-y-auto max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
