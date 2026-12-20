'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ShoppingBag,
  Heart,
  Search,
  Menu,
  X,
  User,
  ShieldCheck,
  Flame,
  ArrowRight,
  Laptop,
  Shirt,
  Sparkles,
  Watch,
  Footprints,
  Home as HomeIcon,
} from 'lucide-react'
import { useStore } from '@/context/store-context'
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES } from '@/lib/mock-data'
import { Product } from '@/types'

export function Header() {
  const router = useRouter()
  const { cartCount, setIsCartOpen, wishlist } = useStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<Product[]>([])
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  
  // Smart Scroll State
  const [isScrolled, setIsScrolled] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const lastScrollY = useRef(0)
  const searchRef = useRef<HTMLDivElement>(null)

  // Smart scroll effect: hides when scrolling down, reappears when scrolling up or hovering
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      // Update isScrolled for background blur intensity
      setIsScrolled(currentScrollY > 40)

      if (currentScrollY > 100) {
        if (currentScrollY > lastScrollY.current + 5) {
          // Scrolling down -> hide sticky header
          setIsVisible(false)
        } else if (currentScrollY < lastScrollY.current - 5) {
          // Scrolling up -> reveal sticky header
          setIsVisible(true)
        }
      } else {
        // At top of page -> always visible
        setIsVisible(true)
      }

      lastScrollY.current = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Live search debouncing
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

  // Close search dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      setIsSearchOpen(false)
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const categoryIcons: Record<string, React.ReactNode> = {
    electronics: <Laptop className="w-3.5 h-3.5" />,
    fashion: <Shirt className="w-3.5 h-3.5" />,
    footwear: <Footprints className="w-3.5 h-3.5" />,
    'home-lifestyle': <HomeIcon className="w-3.5 h-3.5" />,
    beauty: <Sparkles className="w-3.5 h-3.5" />,
    'watches-jewelry': <Watch className="w-3.5 h-3.5" />,
  }

  const shouldShowHeader = isVisible || isHovered || isMobileMenuOpen

  return (
    <>
      {/* Top Announcement Bar (In normal flow, scrolls away cleanly) */}
      <div className="bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 text-white text-[11px] sm:text-xs py-2 px-4 text-center font-medium flex items-center justify-center gap-2 border-b border-zinc-800/60 z-50 relative">
        <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0 animate-bounce" />
        <span className="truncate">
          FESTIVE SALE: Extra 10% OFF with code <strong className="text-amber-400 font-bold underline decoration-amber-400/50">ZOCART10</strong> | Free Express Shipping on ₹999+
        </span>
      </div>

      {/* Invisible hover trigger area when scrolled down and hidden */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        className="fixed top-0 left-0 right-0 h-4 z-40 pointer-events-auto"
      />

      {/* Main Sticky Header with Smooth Translate Animation */}
      <header
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`sticky top-0 z-40 w-full transition-all duration-300 ease-in-out ${
          shouldShowHeader
            ? 'translate-y-0 opacity-100 shadow-md shadow-black/5 dark:shadow-black/40'
            : '-translate-y-full opacity-0 pointer-events-none'
        } ${
          isScrolled
            ? 'bg-white/90 dark:bg-zinc-950/90 backdrop-blur-xl border-b border-zinc-200/70 dark:border-zinc-800/80'
            : 'bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-b border-zinc-100 dark:border-zinc-800'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18 gap-4">
            
            {/* Brand Logo & Mobile Trigger */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <Link href="/" className="flex items-center gap-2.5 group shrink-0">
                <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-amber-500 flex items-center justify-center shadow-md shadow-indigo-500/25 group-hover:scale-105 transition-transform">
                  <span className="font-heading font-black text-white text-lg tracking-tighter">Z</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xl sm:text-2xl font-heading font-black tracking-tight text-zinc-950 dark:text-white flex items-center">
                    ZOCART
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400 ml-1"></span>
                  </span>
                  <span className="text-[9px] font-bold text-zinc-500 dark:text-zinc-400 tracking-widest uppercase -mt-0.5">
                    Premium Store
                  </span>
                </div>
              </Link>
            </div>

            {/* Search Bar with Autocomplete Dropdown */}
            <div ref={searchRef} className="hidden md:flex flex-1 max-w-md lg:max-w-lg relative mx-4">
              <form onSubmit={handleSearchSubmit} className="w-full relative">
                <input
                  type="text"
                  placeholder="Search products, brands, sneakers, audio..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    setIsSearchOpen(true)
                  }}
                  onFocus={() => setIsSearchOpen(true)}
                  className="w-full pl-10 pr-9 py-2 bg-zinc-100/90 dark:bg-zinc-900 text-xs sm:text-sm rounded-full border border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-zinc-900 focus:outline-none transition-all placeholder:text-zinc-400 text-zinc-900 dark:text-zinc-100 shadow-inner"
                />
                <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('')
                      setSearchResults([])
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </form>

              {/* Live Search Popup */}
              {isSearchOpen && searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-100 dark:border-zinc-800 overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="p-2 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 flex justify-between items-center text-xs text-zinc-500 font-medium px-4">
                    <span>Quick Results</span>
                    <span>{searchResults.length} items found</span>
                  </div>
                  <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {searchResults.map((product) => (
                      <Link
                        key={product.id}
                        href={`/products/${product.slug}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="flex items-center gap-3 p-3 hover:bg-zinc-50 dark:hover:bg-zinc-800/70 transition-colors group"
                      >
                        <img
                          src={product.thumbnail}
                          alt={product.title}
                          className="w-11 h-11 rounded-xl object-cover border border-zinc-100 dark:border-zinc-800 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                            {product.title}
                          </p>
                          <p className="text-[11px] text-zinc-500 capitalize">
                            {product.category_slug?.replace('-', ' ')}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white">
                            ₹{product.price.toLocaleString('en-IN')}
                          </p>
                          {product.original_price && (
                            <p className="text-[10px] text-zinc-400 line-through">
                              ₹{product.original_price.toLocaleString('en-IN')}
                            </p>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                  <button
                    onClick={handleSearchSubmit}
                    className="w-full py-2 bg-zinc-50 dark:bg-zinc-800/80 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    View all results for &quot;{searchQuery}&quot;
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Right Action Icons */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Admin Portal Link */}
              <Link
                href="/admin"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/70 dark:text-indigo-300 dark:hover:bg-indigo-900/60 transition-colors border border-indigo-200/60 dark:border-indigo-800/60"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>Admin Panel</span>
              </Link>

              {/* Wishlist Button */}
              <Link
                href="/products?filter=wishlist"
                className="p-2 rounded-xl text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 relative transition-colors"
                title="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute 0.5 top-0.5 right-0.5 w-4 h-4 bg-rose-500 text-white rounded-full text-[9px] font-bold flex items-center justify-center shadow-md animate-in zoom-in">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Cart Trigger */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="p-2 rounded-xl text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 relative transition-colors group"
                title="Shopping Cart"
              >
                <ShoppingBag className="w-5 h-5 group-hover:scale-105 transition-transform text-zinc-900 dark:text-white" />
                {cartCount > 0 && (
                  <span className="absolute 0.5 top-0.5 right-0.5 min-w-[16px] h-4 px-1 bg-indigo-600 text-white rounded-full text-[9px] font-black flex items-center justify-center shadow-md shadow-indigo-500/30 animate-in zoom-in">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Account / User Menu */}
              <Link
                href="/account"
                className="p-2 rounded-xl text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                title="My Account"
              >
                <User className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Secondary Category Navigation Bar */}
          <nav className="hidden lg:flex items-center justify-between py-2 border-t border-zinc-100 dark:border-zinc-800/60 text-xs font-medium overflow-x-auto scrollbar-none">
            <div className="flex items-center gap-6">
              <Link
                href="/products"
                className="text-zinc-900 dark:text-white font-bold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1.5 py-1"
              >
                <span>All Products</span>
              </Link>
              {INITIAL_CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/categories/${cat.slug}`}
                  className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors flex items-center gap-1.5 whitespace-nowrap py-1 hover:font-semibold"
                >
                  {categoryIcons[cat.slug]}
                  <span>{cat.name}</span>
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-4 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
              <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Express Delivery Across India
              </span>
            </div>
          </nav>
        </div>

        {/* Mobile Drawer Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-16 bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 shadow-2xl p-6 z-40 max-h-[calc(100vh-80px)] overflow-y-auto animate-in slide-in-from-top duration-200">
            <form onSubmit={handleSearchSubmit} className="mb-6 relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-zinc-100 dark:bg-zinc-900 rounded-xl text-xs border-none focus:ring-2 focus:ring-indigo-500"
              />
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </form>

            <div className="space-y-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Browse Categories</p>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/products"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 text-xs font-semibold text-zinc-900 dark:text-white flex items-center gap-2"
                >
                  All Products
                </Link>
                {INITIAL_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/categories/${cat.slug}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 text-xs font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-2"
                  >
                    {categoryIcons[cat.slug]}
                    <span className="truncate">{cat.name}</span>
                  </Link>
                ))}
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex flex-col gap-2">
                <Link
                  href="/admin"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold flex items-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4 text-indigo-600" />
                  Go to Admin Panel
                </Link>
                <Link
                  href="/account"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 text-xs font-semibold flex items-center gap-2"
                >
                  <User className="w-4 h-4" />
                  My Account & Orders
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  )
}
