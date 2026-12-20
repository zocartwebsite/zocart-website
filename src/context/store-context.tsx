'use client'

import React, { createContext, useContext, useEffect, useState, useMemo } from 'react'
import { Product, CartItem, Coupon } from '@/types'
import { validateCoupon } from '@/lib/services/coupons'

interface StoreContextType {
  // Cart
  cart: CartItem[]
  addToCart: (product: Product, quantity?: number, selectedSize?: string, selectedColor?: string) => void
  removeFromCart: (cartItemId: string) => void
  updateQuantity: (cartItemId: string, quantity: number) => void
  clearCart: () => void
  cartSubtotal: number
  cartCount: number
  isCartOpen: boolean
  setIsCartOpen: (open: boolean) => void

  // Coupons & Pricing
  appliedCoupon: Coupon | null
  couponMessage: string
  applyCouponCode: (code: string) => Promise<boolean>
  removeCoupon: () => void
  discountAmount: number
  finalTotal: number

  // Wishlist
  wishlist: string[]
  toggleWishlist: (productId: string) => void
  isInWishlist: (productId: string) => boolean

  // Quick View Modal
  quickViewProduct: Product | null
  setQuickViewProduct: (product: Product | null) => void

  // Notification Toast Helper
  toastMessage: string | null
  showToast: (msg: string) => void
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

const CART_STORAGE_KEY = 'zocart_cart_v1'
const WISHLIST_STORAGE_KEY = 'zocart_wishlist_v1'

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [wishlist, setWishlist] = useState<string[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null)
  const [couponMessage, setCouponMessage] = useState('')
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load from local storage
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem(CART_STORAGE_KEY)
      if (storedCart) setCart(JSON.parse(storedCart))

      const storedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY)
      if (storedWishlist) setWishlist(JSON.parse(storedWishlist))
    } catch (err) {
      console.error('Failed to load storage:', err)
    } finally {
      setIsLoaded(true)
    }
  }, [])

  // Persist cart
  useEffect(() => {
    if (!isLoaded) return
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
    } catch (err) {
      console.error('Failed to persist cart:', err)
    }
  }, [cart, isLoaded])

  // Persist wishlist
  useEffect(() => {
    if (!isLoaded) return
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist))
    } catch (err) {
      console.error('Failed to persist wishlist:', err)
    }
  }, [wishlist, isLoaded])

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev))
    }, 3000)
  }

  const addToCart = (
    product: Product,
    quantity = 1,
    selectedSize?: string,
    selectedColor?: string
  ) => {
    const compoundId = `${product.id}-${selectedSize || 'default'}-${selectedColor || 'default'}`

    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex((item) => item.id === compoundId)
      if (existingIdx > -1) {
        const updated = [...prevCart]
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + quantity,
        }
        return updated
      }

      return [
        ...prevCart,
        {
          id: compoundId,
          product,
          quantity,
          selectedSize,
          selectedColor,
        },
      ]
    })

    showToast(`Added "${product.title}" to cart!`)
    setIsCartOpen(true)
  }

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId))
    showToast('Item removed from cart')
  }

  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId)
      return
    }

    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity } : item))
    )
  }

  const clearCart = () => {
    setCart([])
    setAppliedCoupon(null)
  }

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId)
      if (exists) {
        showToast('Removed from Wishlist')
        return prev.filter((id) => id !== productId)
      } else {
        showToast('Saved to Wishlist!')
        return [...prev, productId]
      }
    })
  }

  const isInWishlist = (productId: string) => wishlist.includes(productId)

  const cartSubtotal = useMemo(() => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0)
  }, [cart])

  const cartCount = useMemo(() => {
    return cart.reduce((count, item) => count + item.quantity, 0)
  }, [cart])

  const discountAmount = useMemo(() => {
    if (!appliedCoupon || cartSubtotal === 0) return 0
    if (appliedCoupon.discount_type === 'percentage') {
      return Math.round((cartSubtotal * appliedCoupon.discount_value) / 100)
    }
    return Math.min(appliedCoupon.discount_value, cartSubtotal)
  }, [appliedCoupon, cartSubtotal])

  const finalTotal = useMemo(() => {
    return Math.max(0, cartSubtotal - discountAmount)
  }, [cartSubtotal, discountAmount])

  const applyCouponCode = async (code: string): Promise<boolean> => {
    if (!code.trim()) {
      setCouponMessage('Please enter a coupon code.')
      return false
    }

    const res = await validateCoupon(code, cartSubtotal)
    if (res.valid && res.coupon) {
      setAppliedCoupon(res.coupon)
      setCouponMessage(res.message)
      showToast(`Coupon "${res.coupon.code}" applied!`)
      return true
    } else {
      setCouponMessage(res.message)
      showToast(res.message)
      return false
    }
  }

  const removeCoupon = () => {
    setAppliedCoupon(null)
    setCouponMessage('')
    showToast('Coupon removed')
  }

  return (
    <StoreContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartSubtotal,
        cartCount,
        isCartOpen,
        setIsCartOpen,
        appliedCoupon,
        couponMessage,
        applyCouponCode,
        removeCoupon,
        discountAmount,
        finalTotal,
        wishlist,
        toggleWishlist,
        isInWishlist,
        quickViewProduct,
        setQuickViewProduct,
        toastMessage,
        showToast,
      }}
    >
      {children}
      {/* Dynamic Toast popup */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-zinc-900/95 text-white px-5 py-3.5 rounded-2xl shadow-2xl backdrop-blur-md border border-zinc-700/50 animate-in fade-in slide-in-from-bottom-5 duration-200">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <p className="text-sm font-medium">{toastMessage}</p>
        </div>
      )}
    </StoreContext.Provider>
  )
}

const defaultStoreContext: StoreContextType = {
  cart: [],
  addToCart: () => {},
  removeFromCart: () => {},
  updateQuantity: () => {},
  clearCart: () => {},
  cartSubtotal: 0,
  cartCount: 0,
  isCartOpen: false,
  setIsCartOpen: () => {},
  appliedCoupon: null,
  couponMessage: '',
  applyCouponCode: async () => false,
  removeCoupon: () => {},
  discountAmount: 0,
  finalTotal: 0,
  wishlist: [],
  toggleWishlist: () => {},
  isInWishlist: () => false,
  quickViewProduct: null,
  setQuickViewProduct: () => {},
  toastMessage: null,
  showToast: () => {},
}

export function useStore() {
  const context = useContext(StoreContext)
  return context || defaultStoreContext
}
