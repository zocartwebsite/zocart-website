import React from 'react'
import Link from 'next/link'
import { AdminSidebar } from '@/components/admin/admin-sidebar'
import { ArrowUpRight } from 'lucide-react'

export const metadata = {
  title: 'Admin Portal | ZOCART',
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#F8F9FA] text-[#111111] font-sans selection:bg-[#111111] selection:text-white">
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Clean Monochrome Admin Top Bar */}
        <header className="h-16 border-b border-black/[0.06] bg-white/90 backdrop-blur-xl px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <Link href="/admin" className="md:hidden flex items-center gap-2 mr-2 shrink-0">
              <div className="w-7 h-7 rounded-lg bg-[#111111] flex items-center justify-center font-heading font-extrabold text-white text-xs">
                Z
              </div>
            </Link>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F5F5] text-[11px] font-semibold text-[#111111]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Live · Supabase Connected
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F5F5F5] hover:bg-[#EAEAEA] text-xs font-semibold text-[#111111] transition-colors"
            >
              <span>Live Store</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <div className="flex items-center gap-2.5 pl-3 border-l border-black/[0.08]">
              <div className="w-8 h-8 rounded-full bg-[#111111] flex items-center justify-center text-[11px] font-bold text-white">
                AD
              </div>
              <div className="hidden sm:block text-left leading-tight">
                <p className="text-xs font-bold text-[#111111]">Admin</p>
                <p className="text-[10px] text-[#777777]">Store Manager</p>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Quick Nav Strip */}
        <nav className="md:hidden flex items-center gap-1.5 overflow-x-auto px-4 py-2.5 bg-white border-b border-black/[0.06] scrollbar-none">
          {[
            { href: '/admin', label: 'Overview' },
            { href: '/admin/products', label: 'Products' },
            { href: '/admin/categories', label: 'Categories' },
            { href: '/admin/banners', label: 'Banners' },
            { href: '/admin/orders', label: 'Orders' },
            { href: '/admin/customers', label: 'Customers' },
            { href: '/admin/settings', label: 'Settings' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3.5 py-1.5 rounded-full bg-[#F5F5F5] hover:bg-[#111111] hover:text-white text-xs font-medium text-[#111111] whitespace-nowrap transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto min-w-0 overflow-x-clip">{children}</main>
      </div>
    </div>
  )
}
