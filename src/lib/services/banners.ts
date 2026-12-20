import { createClient } from '@/lib/supabase/client'
import { Banner } from '@/types'
import { INITIAL_BANNERS } from '@/lib/mock-data'

export async function getBanners(includeInactive = false): Promise<Banner[]> {
  try {
    const supabase = createClient()
    let query = supabase.from('banners').select('*').order('display_order', { ascending: true })

    if (!includeInactive) {
      query = query.eq('is_active', true)
    }

    const { data, error } = await query

    if (error || !data || data.length === 0) {
      return includeInactive ? INITIAL_BANNERS : INITIAL_BANNERS.filter((b) => b.is_active)
    }

    return data as Banner[]
  } catch (err) {
    return includeInactive ? INITIAL_BANNERS : INITIAL_BANNERS.filter((b) => b.is_active)
  }
}

export async function createBanner(bannerData: Partial<Banner>): Promise<{ data: Banner | null; error: Error | null }> {
  try {
    const supabase = createClient()
    const newBanner: Banner = {
      id: bannerData.id || `banner-${Date.now()}`,
      title: bannerData.title || 'New Promotional Drop',
      subtitle: bannerData.subtitle || 'Discover premium curated collections.',
      badge_text: bannerData.badge_text || 'SPECIAL OFFER',
      image_url: bannerData.image_url || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop',
      link_url: bannerData.link_url || '/products',
      button_text: bannerData.button_text || 'Shop Now',
      is_active: bannerData.is_active ?? true,
      display_order: bannerData.display_order ?? (INITIAL_BANNERS.length + 1),
      price_tag: bannerData.price_tag,
      discount_tag: bannerData.discount_tag,
      featured_category: bannerData.featured_category,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    const { data, error } = await supabase.from('banners').insert([newBanner]).select().single()

    if (error) {
      INITIAL_BANNERS.push(newBanner)
      return { data: newBanner, error: null }
    }

    return { data: data as Banner, error: null }
  } catch (err: unknown) {
    return { data: null, error: err instanceof Error ? err : new Error(String(err)) }
  }
}

export async function updateBanner(id: string, updates: Partial<Banner>): Promise<{ data: Banner | null; error: Error | null }> {
  try {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('banners')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()

    if (error) {
      const idx = INITIAL_BANNERS.findIndex((b) => b.id === id)
      if (idx !== -1) {
        INITIAL_BANNERS[idx] = { ...INITIAL_BANNERS[idx], ...updates }
        return { data: INITIAL_BANNERS[idx], error: null }
      }
    }

    return { data: data as Banner, error: null }
  } catch (err: unknown) {
    return { data: null, error: err instanceof Error ? err : new Error(String(err)) }
  }
}

export async function deleteBanner(id: string): Promise<{ success: boolean; error: Error | null }> {
  try {
    const supabase = createClient()
    const { error } = await supabase.from('banners').delete().eq('id', id)

    const idx = INITIAL_BANNERS.findIndex((b) => b.id === id)
    if (idx !== -1) {
      INITIAL_BANNERS.splice(idx, 1)
    }

    return { success: !error, error: error ? new Error(error.message) : null }
  } catch (err: unknown) {
    return { success: false, error: err instanceof Error ? err : new Error(String(err)) }
  }
}
