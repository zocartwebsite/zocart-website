'use client'

import React from 'react'
import { usePathname } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { CartDrawer } from '@/components/cart/cart-drawer'
import { QuickViewModal } from '@/components/storefront/quick-view-modal'
import { MotionProvider } from '@/components/ui/motion'

export function StorefrontShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAdminRoute = pathname?.startsWith('/admin')

  if (isAdminRoute) {
    return (
      <MotionProvider>
        <div className="overflow-x-clip min-h-screen">{children}</div>
        <CartDrawer />
        <QuickViewModal />
      </MotionProvider>
    )
  }

  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col bg-white text-[#111111] selection:bg-[#111111] selection:text-white overflow-x-clip">
        <Header />
        <main className="flex-1 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
          {children}
        </main>
        <Footer />
        <CartDrawer />
        <QuickViewModal />
      </div>
    </MotionProvider>
  )
}
