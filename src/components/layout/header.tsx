'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShoppingBag,
  Heart,
  Search,
  Menu,
  X,
  User,
  ArrowRight,
  LayoutGrid,
} from 'lucide-react'
import { useStore } from '@/context/store-context'
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES } from '@/lib/mock-data'
import { Product } from '@/types'
import { EASE_PREMIUM } from '@/components/ui/motion'

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Shop' },
  { href: '/categories', label: 'Categories' },
  { href: '/account', label: 'My Orders' },
]

export function Header() {
  const router = useRouter()
  const pathname = usePathname()
  const { cartCount, setIsCartOpen, wishlist } = useStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<Product[]>([])
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isSearchExpanded, setIsSearchExpanded] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  const searchRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([])
      return
    }
    const q = searchQuery.toLowerCase()
    const matches = INITIAL_PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category_slug?.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.toLowerCase().includes(q))
    ).slice(0, 5)
    setSearchResults(matches)
  }, [searchQuery])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false)
        if (!searchQuery) setIsSearchExpanded(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [searchQuery])

  useEffect(() => {
    if (isSearchExpanded) {
      searchInputRef.current?.focus()
    }
  }, [isSearchExpanded])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      setIsSearchOpen(false)
      setIsMobileMenuOpen(false)
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  return (
    <>
      {/* Thin Top Announcement Bar */}
      <div className="bg-[#111111] text-white text-[11px] sm:text-xs py-2.5 px-4 text-center tracking-wide font-medium">
        <div className="max-w-[1320px] mx-auto flex items-center justify-center gap-2">
          <span className="truncate">
            Free Express Shipping on orders over ₹999 · Use code{' '}
            <strong className="font-semibold underline underline-offset-2 decoration-white/50">
              ZOCART10
            </strong>{' '}
            for 10% off
          </span>
          <Link
            href="/products"
            className="hidden sm:inline-flex items-center gap-1 text-white/80 hover:text-white transition-colors ml-1"
          >
            <span>Shop now</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Sticky Minimalist Header */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-xl border-b border-black/[0.08] shadow-[0_1px_12px_rgba(0,0,0,0.04)]'
            : 'bg-white/95 backdrop-blur-md border-b border-black/[0.06]'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-[72px] gap-4">
            {/* Left: Mobile trigger + Logo */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-[#111111] hover:bg-[#F5F5F5] transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <Link href="/" className="flex items-center gap-2.5 group">
                <div className="w-8 h-8 rounded-xl bg-[#111111] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                  <span className="font-heading font-extrabold text-white text-sm tracking-tight">
                    Z
                  </span>
                </div>
                <span className="text-lg sm:text-xl font-heading font-extrabold tracking-tight text-[#111111]">
                  ZOCART
                </span>
              </Link>
            </div>

            {/* Center: Clean Primary Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname?.startsWith(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F5F5F5] text-[#111111] font-semibold'
                        : 'text-[#555555] hover:text-[#111111] hover:bg-[#F8F9FA]'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>

            {/* Right: Search, Wishlist, Cart, Account, Admin */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Desktop Search Bar / Expandable */}
              <div ref={searchRef} className="hidden md:flex items-center relative">
                {isSearchExpanded || searchQuery ? (
                  <form onSubmit={handleSearchSubmit} className="relative">
                    <Search className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      placeholder="Search products..."
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value)
                        setIsSearchOpen(true)
                      }}
                      onFocus={() => setIsSearchOpen(true)}
                      className="w-56 lg:w-64 pl-10 pr-8 py-2 bg-[#F5F5F5] rounded-full text-xs sm:text-sm text-[#111111] placeholder:text-[#888888] border border-transparent focus:border-[#111111]/20 focus:bg-white focus:outline-none transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('')
                        setSearchResults([])
                        setIsSearchOpen(false)
                        setIsSearchExpanded(false)
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#777777] hover:text-[#111111]"
                      aria-label="Clear search"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </form>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsSearchExpanded(true)}
                    className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#F5F5F5] hover:bg-[#ECECEC] text-[#555555] text-xs font-medium transition-colors"
                    aria-label="Open search"
                  >
                    <Search className="w-4 h-4 text-[#111111]" />
                    <span className="hidden xl:inline text-[#666666]">Search...</span>
                  </button>
                )}

                {/* Autocomplete Dropdown */}
                <AnimatePresence>
                  {isSearchOpen && searchResults.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: EASE_PREMIUM }}
                      className="absolute top-full right-0 mt-2.5 w-80 sm:w-96 bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-black/[0.06] overflow-hidden z-50"
                    >
                      <div className="px-4 py-2.5 bg-[#F8F9FA] border-b border-black/[0.05] flex justify-between items-center text-[11px] font-medium text-[#666666]">
                        <span>Quick Results</span>
                        <span>{searchResults.length} found</span>
                      </div>
                      <div className="divide-y divide-black/[0.05]">
                        {searchResults.map((product) => (
                          <Link
                            key={product.id}
                            href={`/products/${product.slug}`}
                            onClick={() => {
                              setIsSearchOpen(false)
                              setIsSearchExpanded(false)
                            }}
                            className="flex items-center gap-3 p-3 hover:bg-[#F8F9FA] transition-colors group"
                          >
                            <img
                              src={product.thumbnail}
                              alt={product.title}
                              className="w-12 h-12 rounded-2xl object-cover bg-[#F5F5F5] shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs sm:text-sm font-semibold text-[#111111] truncate group-hover:underline">
                                {product.title}
                              </p>
                              <p className="text-[11px] text-[#777777] capitalize">
                                {product.category_slug?.replace('-', ' ')}
                              </p>
                            </div>
                            <span className="text-xs sm:text-sm font-bold text-[#111111] shrink-0">
                              ₹{product.price.toLocaleString('en-IN')}
                            </span>
                          </Link>
                        ))}
                      </div>
                      <button
                        onClick={handleSearchSubmit}
                        className="w-full py-2.5 bg-[#F5F5F5] hover:bg-[#ECECEC] text-xs font-semibold text-[#111111] flex items-center justify-center gap-1.5 transition-colors"
                      >
                        View all results
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Subtle Admin Link */}
              <Link
                href="/admin"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium text-[#555555] hover:text-[#111111] bg-[#F5F5F5] hover:bg-[#EAEAEA] transition-colors"
                title="Admin Portal"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Admin</span>
              </Link>

              {/* Wishlist */}
              <Link
                href="/products?filter=wishlist"
                className="w-10 h-10 rounded-full flex items-center justify-center text-[#111111] hover:bg-[#F5F5F5] relative transition-colors"
                title="Wishlist"
                aria-label="Wishlist"
              >
                <Heart className="w-[18px] h-[18px]" />
                {wishlist.length > 0 && (
                  <motion.span
                    key={wishlist.length}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                    className="absolute top-1 right-1 min-w-[16px] h-4 px-1 bg-[#111111] text-white rounded-full text-[9px] font-bold flex items-center justify-center"
                  >
                    {wishlist.length}
                  </motion.span>
                )}
              </Link>

              {/* Cart */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsCartOpen(true)}
                className="w-10 h-10 rounded-full flex items-center justify-center text-[#111111] hover:bg-[#F5F5F5] relative transition-colors"
                title="Shopping Cart"
                aria-label="Open shopping cart"
              >
                <ShoppingBag className="w-[18px] h-[18px]" />
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.4, opacity: 0, rotate: -12 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 520, damping: 20 }}
                    className="absolute top-1 right-1 min-w-[16px] h-4 px-1 bg-[#111111] text-white rounded-full text-[9px] font-bold flex items-center justify-center"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </motion.button>

              {/* Account */}
              <Link
                href="/account"
                className="w-10 h-10 rounded-full flex items-center justify-center text-[#111111] hover:bg-[#F5F5F5] transition-colors"
                title="My Account"
                aria-label="My Account"
              >
                <User className="w-[18px] h-[18px]" />
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: EASE_PREMIUM }}
              className="lg:hidden overflow-hidden bg-white border-b border-black/[0.08] shadow-xl"
            >
              <div className="px-4 sm:px-6 py-5 space-y-5">
                <form onSubmit={handleSearchSubmit} className="relative">
                  <Search className="w-4 h-4 text-[#777777] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search products, categories..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-[#F5F5F5] rounded-full text-sm text-[#111111] placeholder:text-[#888888] focus:outline-none focus:ring-2 focus:ring-[#111111]/15"
                  />
                </form>

                <div className="space-y-1">
                  {NAV_LINKS.map((link) => {
                    const isActive =
                      link.href === '/'
                        ? pathname === '/'
                        : pathname?.startsWith(link.href)
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#111111] text-white'
                            : 'text-[#111111] hover:bg-[#F5F5F5]'
                        }`}
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="w-4 h-4 opacity-60" />
                      </Link>
                    )
                  })}
                </div>

                <div className="pt-3 border-t border-black/[0.06] space-y-2.5">
                  <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-[#777777]">
                    Categories
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {INITIAL_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/categories/${cat.slug}`}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="px-3.5 py-2 rounded-full bg-[#F5F5F5] hover:bg-[#EAEAEA] text-xs font-medium text-[#111111] transition-colors"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-black/[0.06]">
                  <Link
                    href="/admin"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#F5F5F5] hover:bg-[#EAEAEA] text-xs font-semibold text-[#111111] transition-colors"
                  >
                    <LayoutGrid className="w-4 h-4" />
                    <span>Open Admin Portal</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
