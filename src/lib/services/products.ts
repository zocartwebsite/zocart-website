import { createClient } from '@/lib/supabase/client'
import { Product, FilterState } from '@/types'
import { INITIAL_PRODUCTS } from '@/lib/mock-data'

export async function getProducts(filters?: FilterState): Promise<Product[]> {
  try {
    const supabase = createClient()
    let query = supabase.from('products').select('*')

    if (filters?.category && filters.category !== 'all') {
      query = query.eq('category_slug', filters.category)
    }

    if (filters?.minPrice !== undefined) {
      query = query.gte('price', filters.minPrice)
    }

    if (filters?.maxPrice !== undefined) {
      query = query.lte('price', filters.maxPrice)
    }

    if (filters?.rating !== undefined && filters.rating > 0) {
      query = query.gte('rating', filters.rating)
    }

    if (filters?.inStockOnly) {
      query = query.gt('stock', 0)
    }

    if (filters?.sortBy) {
      switch (filters.sortBy) {
        case 'price-low':
          query = query.order('price', { ascending: true })
          break
        case 'price-high':
          query = query.order('price', { ascending: false })
          break
        case 'rating':
          query = query.order('rating', { ascending: false })
          break
        case 'newest':
          query = query.order('created_at', { ascending: false })
          break
        case 'popular':
        default:
          query = query.order('rating', { ascending: false })
          break
      }
    }

    const { data, error } = await query

    if (error || !data || data.length === 0) {
      // Return filtered mock products
      return filterMockProducts(INITIAL_PRODUCTS, filters)
    }

    return data as Product[]
  } catch (err) {
    return filterMockProducts(INITIAL_PRODUCTS, filters)
  }
}

export async function getProductByIdOrSlug(idOrSlug: string): Promise<Product | null> {
  try {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .or(`id.eq.${idOrSlug},slug.eq.${idOrSlug}`)
      .single()

    if (error || !data) {
      const mock = INITIAL_PRODUCTS.find(
        (p) => p.id === idOrSlug || p.slug === idOrSlug
      )
      return mock || null
    }

    return data as Product
  } catch (err) {
    const mock = INITIAL_PRODUCTS.find(
      (p) => p.id === idOrSlug || p.slug === idOrSlug
    )
    return mock || null
  }
}

export async function createProduct(product: Partial<Product>): Promise<{ data: Product | null; error: Error | null }> {
  try {
    const supabase = createClient()
    const slug = product.slug || product.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || `prod-${Date.now()}`
    
    const newProduct = {
      ...product,
      slug,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    const { data, error } = await supabase
      .from('products')
      .insert([newProduct])
      .select()
      .single()

    if (error) {
      // In-memory support for preview if Supabase table is not yet executed
      const fallbackItem: Product = {
        id: `p-${Date.now()}`,
        title: product.title || 'Untitled Product',
        slug,
        description: product.description || '',
        price: product.price || 0,
        original_price: product.original_price,
        discount_percentage: product.original_price && product.price ? Math.round(((product.original_price - product.price) / product.original_price) * 100) : 0,
        category_slug: product.category_slug || 'electronics',
        category_id: product.category_id,
        stock: product.stock ?? 10,
        sku: product.sku || `SKU-${Date.now()}`,
        images: product.images || [product.thumbnail || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop'],
        thumbnail: product.thumbnail || product.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop',
        rating: 5.0,
        review_count: 1,
        is_featured: product.is_featured ?? false,
        is_trending: product.is_trending ?? false,
        is_new: product.is_new ?? true,
        tags: product.tags || [],
      }
      INITIAL_PRODUCTS.unshift(fallbackItem)
      return { data: fallbackItem, error: null }
    }

    return { data: data as Product, error: null }
  } catch (err: unknown) {
    return { data: null, error: err instanceof Error ? err : new Error(String(err)) }
  }
}

export async function updateProduct(id: string, updates: Partial<Product>): Promise<{ data: Product | null; error: Error | null }> {
  try {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('products')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()

    if (error) {
      const idx = INITIAL_PRODUCTS.findIndex((p) => p.id === id)
      if (idx !== -1) {
        INITIAL_PRODUCTS[idx] = { ...INITIAL_PRODUCTS[idx], ...updates }
        return { data: INITIAL_PRODUCTS[idx], error: null }
      }
    }

    return { data: data as Product, error: null }
  } catch (err: unknown) {
    return { data: null, error: err instanceof Error ? err : new Error(String(err)) }
  }
}

export async function deleteProduct(id: string): Promise<{ success: boolean; error: Error | null }> {
  try {
    const supabase = createClient()
    const { error } = await supabase.from('products').delete().eq('id', id)
    
    // Also remove from mock fallback
    const idx = INITIAL_PRODUCTS.findIndex((p) => p.id === id)
    if (idx !== -1) {
      INITIAL_PRODUCTS.splice(idx, 1)
    }

    return { success: !error, error: error ? new Error(error.message) : null }
  } catch (err: unknown) {
    return { success: false, error: err instanceof Error ? err : new Error(String(err)) }
  }
}

function filterMockProducts(products: Product[], filters?: FilterState): Product[] {
  let result = [...products]

  if (filters?.searchQuery) {
    const q = filters.searchQuery.toLowerCase()
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.toLowerCase().includes(q)) ||
        p.category_slug?.toLowerCase().includes(q)
    )
  }

  if (filters?.category && filters.category !== 'all') {
    result = result.filter((p) => p.category_slug === filters.category)
  }

  if (filters?.minPrice !== undefined) {
    result = result.filter((p) => p.price >= filters.minPrice!)
  }

  if (filters?.maxPrice !== undefined) {
    result = result.filter((p) => p.price <= filters.maxPrice!)
  }

  if (filters?.rating !== undefined && filters.rating > 0) {
    result = result.filter((p) => p.rating >= filters.rating!)
  }

  if (filters?.inStockOnly) {
    result = result.filter((p) => p.stock > 0)
  }

  if (filters?.sortBy) {
    switch (filters.sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        result.sort((a, b) => (b.is_new ? 1 : 0) - (a.is_new ? 1 : 0))
        break
      case 'popular':
      default:
        result.sort((a, b) => b.review_count - a.review_count)
        break
    }
  }

  return result
}
