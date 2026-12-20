'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingBag,
  Users,
  Settings,
  Store,
  Image as ImageIcon,
  ArrowUpRight,
} from 'lucide-react'

export function AdminSidebar() {
  const pathname = usePathname()

  const navItems = [
    { href: '/admin', label: 'Overview', icon: LayoutDashboard },
    { href: '/admin/products', label: 'Products', icon: Package },
    { href: '/admin/categories', label: 'Categories', icon: FolderTree },
    { href: '/admin/banners', label: 'Banners', icon: ImageIcon },
    { href: '/admin/orders', label: 'Orders', icon: ShoppingBag },
    { href: '/admin/customers', label: 'Customers', icon: Users },
    { href: '/admin/settings', label: 'Settings', icon: Settings },
  ]

  return (
    <aside className="hidden md:flex w-64 bg-white text-[#111111] flex-col justify-between border-r border-black/[0.06] shrink-0 min-h-screen sticky top-0 h-screen">
      <div>
        {/* Brand */}
        <div className="px-6 h-16 border-b border-black/[0.06] flex items-center">
          <Link href="/admin" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#111111] flex items-center justify-center font-heading font-extrabold text-white text-sm">
              Z
            </div>
            <div className="leading-tight">
              <span className="font-heading font-extrabold text-[#111111] text-base tracking-tight block">
                ZOCART
              </span>
              <span className="text-[10px] font-semibold text-[#777777] tracking-wider uppercase block">
                Admin Portal
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          <p className="px-3.5 pb-2 pt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#888888]">
            Management
          </p>
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive =
              item.href === '/admin'
                ? pathname === '/admin'
                : pathname?.startsWith(item.href)

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-full text-xs sm:text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'bg-[#111111] text-white font-semibold'
                    : 'text-[#555555] hover:text-[#111111] hover:bg-[#F5F5F5]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Footer Return to Store */}
      <div className="p-4 border-t border-black/[0.06]">
        <Link
          href="/"
          className="flex items-center justify-between px-4 py-3 rounded-full bg-[#F5F5F5] hover:bg-[#EAEAEA] text-xs font-semibold text-[#111111] transition-colors"
        >
          <div className="flex items-center gap-2">
            <Store className="w-4 h-4" />
            <span>View Storefront</span>
          </div>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </aside>
  )
}
