'use client'

import React, { useState, useEffect } from 'react'
import { Plus, Edit2, Trash2, X, Eye, EyeOff } from 'lucide-react'
import { Banner, Category } from '@/types'
import { getBanners, createBanner, updateBanner, deleteBanner } from '@/lib/services/banners'
import { getCategories } from '@/lib/services/categories'
import { ImageUploadField } from '@/components/admin/image-upload-field'

export default function AdminBannersPage() {
  const [banners, setBanners] = useState<Banner[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null)
  const [form, setForm] = useState({
    title: '',
    subtitle: '',
    badge_text: '',
    image_url: '',
    link_url: '/products',
    button_text: 'Shop Now',
    featured_category: 'electronics',
    price_tag: '',
    discount_tag: '',
    display_order: 1,
    is_active: true,
  })

  useEffect(() => {
    async function load() {
      const [b, c] = await Promise.all([getBanners(true), getCategories()])
      setBanners(b)
      setCategories(c)
      setIsLoading(false)
    }
    load()
  }, [])

  const handleOpenAdd = () => {
    setEditingBanner(null)
    setForm({
      title: 'Next-Gen Wireless Acoustics',
      subtitle: 'Experience spatial audio with hybrid active noise cancellation.',
      badge_text: 'NEW COLLECTION',
      image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop',
      link_url: '/categories/electronics',
      button_text: 'Shop Now',
      featured_category: categories[0]?.slug || 'electronics',
      price_tag: 'Starting at ₹3,499',
      discount_tag: 'Save 30%',
      display_order: banners.length + 1,
      is_active: true,
    })
    setIsModalOpen(true)
  }

  const handleOpenEdit = (b: Banner) => {
    setEditingBanner(b)
    setForm({
      title: b.title,
      subtitle: b.subtitle || '',
      badge_text: b.badge_text || '',
      image_url: b.image_url,
      link_url: b.link_url,
      button_text: b.button_text,
      featured_category: b.featured_category || 'electronics',
      price_tag: b.price_tag || '',
      discount_tag: b.discount_tag || '',
      display_order: b.display_order,
      is_active: b.is_active,
    })
    setIsModalOpen(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()

    if (editingBanner) {
      const res = await updateBanner(editingBanner.id, {
        title: form.title,
        subtitle: form.subtitle,
        badge_text: form.badge_text,
        image_url: form.image_url,
        link_url: form.link_url,
        button_text: form.button_text,
        featured_category: form.featured_category,
        price_tag: form.price_tag,
        discount_tag: form.discount_tag,
        display_order: Number(form.display_order),
        is_active: form.is_active,
      })
      if (res.data) {
        setBanners((prev) => prev.map((item) => (item.id === res.data!.id ? res.data! : item)))
      }
    } else {
      const res = await createBanner({
        title: form.title,
        subtitle: form.subtitle,
        badge_text: form.badge_text,
        image_url: form.image_url,
        link_url: form.link_url,
        button_text: form.button_text,
        featured_category: form.featured_category,
        price_tag: form.price_tag,
        discount_tag: form.discount_tag,
        display_order: Number(form.display_order),
        is_active: form.is_active,
      })
      if (res.data) {
        setBanners((prev) => [...prev, res.data!])
      }
    }

    setIsModalOpen(false)
  }

  const handleToggleActive = async (banner: Banner) => {
    const updatedStatus = !banner.is_active
    await updateBanner(banner.id, { is_active: updatedStatus })
    setBanners((prev) =>
      prev.map((item) => (item.id === banner.id ? { ...item, is_active: updatedStatus } : item))
    )
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this hero banner?')) return
    await deleteBanner(id)
    setBanners((prev) => prev.filter((b) => b.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#111111] tracking-tight">
            Manage Banners
          </h1>
          <p className="text-xs sm:text-sm text-[#666666] mt-1">
            Configure homepage hero campaigns, copy, badges, and display order.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 rounded-full bg-[#111111] hover:bg-black text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Banner</span>
        </button>
      </div>

      {isLoading ? (
        <div className="p-12 rounded-3xl bg-white border border-black/[0.06] text-center text-xs text-[#777777]">
          Loading banners...
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {banners.map((banner) => (
            <div
              key={banner.id}
              className="rounded-3xl bg-white border border-black/[0.06] overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)]"
            >
              {banner.image_url && (
                <div className="relative aspect-[16/6] w-full bg-[#F5F5F5] overflow-hidden border-b border-black/[0.05]">
                  <img
                    src={banner.image_url}
                    alt={banner.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-3 py-1 rounded-full bg-[#F5F5F5] text-[#111111] font-mono text-[11px] font-bold">
                      #{banner.display_order}
                    </span>
                    {banner.badge_text && (
                      <span className="px-3 py-1 rounded-full bg-[#111111] text-white text-[10px] font-bold uppercase tracking-wider">
                        {banner.badge_text}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => handleToggleActive(banner)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${banner.is_active
                        ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                        : 'bg-[#F5F5F5] text-[#888888] hover:text-[#111111]'
                        }`}
                      title={banner.is_active ? 'Visible on Storefront' : 'Hidden'}
                    >
                      {banner.is_active ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => handleOpenEdit(banner)}
                      className="w-8 h-8 rounded-full bg-[#F5F5F5] hover:bg-[#EAEAEA] text-[#111111] flex items-center justify-center transition-colors"
                      title="Edit Banner"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(banner.id)}
                      className="w-8 h-8 rounded-full bg-[#F5F5F5] hover:bg-rose-50 text-[#555555] hover:text-rose-600 flex items-center justify-center transition-colors"
                      title="Delete Banner"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="font-heading font-bold text-lg text-[#111111] leading-snug">
                    {banner.title}
                  </h3>
                  <p className="text-xs text-[#666666] mt-1 line-clamp-2 leading-relaxed">
                    {banner.subtitle || 'No subtitle provided.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                  {banner.featured_category && (
                    <span className="px-3 py-1 rounded-full bg-[#F5F5F5] text-[#333333] font-medium capitalize">
                      {banner.featured_category}
                    </span>
                  )}
                  {banner.price_tag && (
                    <span className="px-3 py-1 rounded-full bg-[#F5F5F5] text-[#111111] font-semibold">
                      {banner.price_tag}
                    </span>
                  )}
                  {banner.discount_tag && (
                    <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 font-semibold border border-amber-200">
                      {banner.discount_tag}
                    </span>
                  )}
                </div>
              </div>

              <div className="px-6 py-4 bg-[#F8F9FA] border-t border-black/[0.05] flex items-center justify-between text-xs gap-3">
                <span className="text-[#666666] truncate">
                  CTA: &ldquo;{banner.button_text}&rdquo; → {banner.link_url}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold shrink-0 border ${banner.is_active
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-white text-[#777777] border-black/[0.08]'
                    }`}
                >
                  {banner.is_active ? 'Live' : 'Paused'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
          />

          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative w-full max-w-2xl bg-white border border-black/[0.06] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-black/[0.06]">
                <h3 className="text-xl font-heading font-extrabold text-[#111111]">
                  {editingBanner ? 'Edit Banner' : 'Add Banner'}
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-9 h-9 rounded-full hover:bg-[#F5F5F5] flex items-center justify-center text-[#555555]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#111111]">Banner Title *</label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#F8F9FA] rounded-2xl text-xs text-[#111111] border border-black/[0.08] focus:border-[#111111] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#111111]">Subtitle *</label>
                  <textarea
                    rows={2}
                    required
                    value={form.subtitle}
                    onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#F8F9FA] rounded-2xl text-xs text-[#111111] border border-black/[0.08] focus:border-[#111111] focus:bg-white focus:outline-none"
                  />
                </div>

                <ImageUploadField
                  label="Hero Banner Image"
                  value={form.image_url}
                  onChange={(url) => setForm({ ...form, image_url: url })}
                  aspectClass="aspect-[16/6]"
                  recommendedDimensions="1920 × 700 px"
                  aspectRatioLabel="16:6 wide"
                  maxSizeMB={2}
                  required
                  helperNote="Keep key text/subjects centered for mobile cropping."
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#111111]">Badge Text</label>
                    <input
                      type="text"
                      value={form.badge_text}
                      onChange={(e) => setForm({ ...form, badge_text: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#F8F9FA] rounded-2xl text-xs text-[#111111] border border-black/[0.08] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#111111]">Featured Category</label>
                    <select
                      value={form.featured_category}
                      onChange={(e) => setForm({ ...form, featured_category: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#F8F9FA] rounded-2xl text-xs text-[#111111] border border-black/[0.08] focus:outline-none"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#111111]">Price Tag</label>
                    <input
                      type="text"
                      value={form.price_tag}
                      onChange={(e) => setForm({ ...form, price_tag: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#F8F9FA] rounded-2xl text-xs text-[#111111] border border-black/[0.08] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#111111]">Discount Tag</label>
                    <input
                      type="text"
                      value={form.discount_tag}
                      onChange={(e) => setForm({ ...form, discount_tag: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#F8F9FA] rounded-2xl text-xs text-[#111111] border border-black/[0.08] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#111111]">Button Text</label>
                    <input
                      type="text"
                      value={form.button_text}
                      onChange={(e) => setForm({ ...form, button_text: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#F8F9FA] rounded-2xl text-xs text-[#111111] border border-black/[0.08] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#111111]">Destination URL</label>
                    <input
                      type="text"
                      value={form.link_url}
                      onChange={(e) => setForm({ ...form, link_url: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#F8F9FA] rounded-2xl text-xs text-[#111111] border border-black/[0.08] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-1">
                  <label className="flex items-center gap-2 text-xs font-medium text-[#111111] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.is_active}
                      onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                      className="rounded accent-[#111111]"
                    />
                    <span>Active on Storefront</span>
                  </label>

                  <div className="flex items-center gap-2 text-xs font-medium text-[#111111]">
                    <span>Order:</span>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={form.display_order}
                      onChange={(e) => setForm({ ...form, display_order: Number(e.target.value) })}
                      className="w-16 px-2.5 py-1 bg-[#F8F9FA] rounded-full text-[#111111] border border-black/[0.08] text-center"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2.5 pt-4 border-t border-black/[0.06]">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-5 py-2.5 rounded-full bg-[#F5F5F5] hover:bg-[#EAEAEA] text-xs font-semibold text-[#111111]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-[#111111] hover:bg-black text-xs font-semibold text-white"
                  >
                    {editingBanner ? 'Save Changes' : 'Create Banner'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
