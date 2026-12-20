import { createClient } from '@/lib/supabase/client'
import { Category } from '@/types'
import { INITIAL_CATEGORIES } from '@/lib/mock-data'

export async function getCategories(): Promise<Category[]> {
  try {
    const supabase = createClient()
    const { data, error } = await supabase.from('categories').select('*').order('name')

    if (error || !data || data.length === 0) {
      return INITIAL_CATEGORIES
    }

    return data as Category[]
  } catch (err) {
    return INITIAL_CATEGORIES
  }
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  try {
    const supabase = createClient()
    const { data, error } = await supabase.from('categories').select('*').eq('slug', slug).single()

    if (error || !data) {
      const mock = INITIAL_CATEGORIES.find((c) => c.slug === slug)
      return mock || null
    }

    return data as Category
  } catch (err) {
    const mock = INITIAL_CATEGORIES.find((c) => c.slug === slug)
    return mock || null
  }
}

export async function createCategory(cat: Partial<Category>): Promise<{ data: Category | null; error: Error | null }> {
  try {
    const supabase = createClient()
    const slug = cat.slug || cat.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || `cat-${Date.now()}`
    
    const newCategory: Category = {
      id: cat.id || `cat-${Date.now()}`,
      name: cat.name || 'New Category',
      slug,
      description: cat.description || '',
      image_url: cat.image_url || 'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=800&auto=format&fit=crop',
      icon: cat.icon || 'Folder',
      is_featured: cat.is_featured ?? true,
      item_count: cat.item_count ?? 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    const { data, error } = await supabase.from('categories').insert([newCategory]).select().single()

    if (error) {
      INITIAL_CATEGORIES.push(newCategory)
      return { data: newCategory, error: null }
    }

    return { data: data as Category, error: null }
  } catch (err: unknown) {
    return { data: null, error: err instanceof Error ? err : new Error(String(err)) }
  }
}

export async function updateCategory(id: string, updates: Partial<Category>): Promise<{ data: Category | null; error: Error | null }> {
  try {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('categories')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()

    if (error) {
      const idx = INITIAL_CATEGORIES.findIndex((c) => c.id === id)
      if (idx !== -1) {
        INITIAL_CATEGORIES[idx] = { ...INITIAL_CATEGORIES[idx], ...updates }
        return { data: INITIAL_CATEGORIES[idx], error: null }
      }
    }

    return { data: data as Category, error: null }
  } catch (err: unknown) {
    return { data: null, error: err instanceof Error ? err : new Error(String(err)) }
  }
}

export async function deleteCategory(id: string): Promise<{ success: boolean; error: Error | null }> {
  try {
    const supabase = createClient()
    const { error } = await supabase.from('categories').delete().eq('id', id)
    
    const idx = INITIAL_CATEGORIES.findIndex((c) => c.id === id)
    if (idx !== -1) {
      INITIAL_CATEGORIES.splice(idx, 1)
    }

    return { success: !error, error: error ? new Error(error.message) : null }
  } catch (err: unknown) {
    return { success: false, error: err instanceof Error ? err : new Error(String(err)) }
  }
}
