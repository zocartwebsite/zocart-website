'use client'

import React, { useState, useEffect } from 'react'
import {
  Sparkles,
  Plus,
  Edit2,
  Trash2,
  X,
  Check,
  Eye,
  EyeOff,
  Flame,
  ArrowRight,
  Laptop,
  Shirt,
  Watch,
  Footprints,
  Home as HomeIcon,
} from 'lucide-react'
import { Banner, Category } from '@/types'
import { getBanners, createBanner, updateBanner, deleteBanner } from '@/lib/services/banners'
import { getCategories } from '@/lib/services/categories'

export default function AdminBannersPage() {
  const [banners, setBanners] = useState<Banner[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Modal State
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
      badge_text: 'SPECIAL LAUNCH • 30% OFF',
      image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop',
      link_url: '/categories/electronics',
      button_text: 'Explore Audio Gear',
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
    if (!confirm('Are you sure you want to delete this hero showcase banner?')) return
    await deleteBanner(id)
    setBanners((prev) => prev.filter((b) => b.id !== id))
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Hero Banners & Multi-Product Showcases
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Manage top homepage promotions, multi-product drop campaigns, and interactive showcase animations.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Hero Banner</span>
        </button>
      </div>

      {/* Banners Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {banners.map((banner) => (
          <div
            key={banner.id}
            className="p-6 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-4 flex flex-col justify-between relative overflow-hidden"
          >
            {/* Header info */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-xl bg-zinc-800 text-indigo-400 font-mono text-xs font-bold border border-zinc-700">
                    Slide #{banner.display_order}
                  </span>
                  {banner.badge_text && (
                    <span className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-bold border border-indigo-400/30">
                      {banner.badge_text}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleActive(banner)}
                    className={`p-2 rounded-xl transition-colors ${
                      banner.is_active
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20'
                        : 'bg-zinc-800 text-zinc-500 hover:text-zinc-300'
                    }`}
                    title={banner.is_active ? 'Active on Storefront' : 'Inactive (Hidden)'}
                  >
                    {banner.is_active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => handleOpenEdit(banner)}
                    className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
                    title="Edit Banner"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(banner.id)}
                    className="p-2 rounded-xl bg-zinc-800 hover:bg-rose-950/60 text-zinc-300 hover:text-rose-400 transition-colors"
                    title="Delete Banner"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div>
                <h3 className="font-heading font-bold text-lg text-white leading-tight">
                  {banner.title}
                </h3>
                <p className="text-xs text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                  {banner.subtitle || 'No subtitle provided.'}
                </p>
              </div>

              {/* Tag Callouts */}
              <div className="flex items-center gap-3 pt-1 text-xs">
                {banner.featured_category && (
                  <span className="px-2.5 py-1 rounded-lg bg-zinc-800 text-zinc-300 font-semibold capitalize">
                    Category: {banner.featured_category}
                  </span>
                )}
                {banner.price_tag && (
                  <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-300 font-bold border border-amber-500/20">
                    {banner.price_tag}
                  </span>
                )}
                {banner.discount_tag && (
                  <span className="px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-300 font-bold border border-rose-500/20">
                    {banner.discount_tag}
                  </span>
                )}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-zinc-800 flex items-center justify-between text-xs">
              <span className="text-zinc-500">CTA: &quot;{banner.button_text}&quot; &rarr; {banner.link_url}</span>
              <span className={`font-bold ${banner.is_active ? 'text-emerald-400' : 'text-zinc-500'}`}>
                {banner.is_active ? '● Live on Store' : '○ Paused'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Banner Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto animate-in fade-in duration-200">
          <div
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                <h3 className="text-xl font-black text-white">
                  {editingBanner ? 'Edit Hero Showcase Banner' : 'Add New Hero Banner'}
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 rounded-xl text-zinc-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-300">Banner Campaign Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Next-Generation Tech & Acoustics"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-xs text-white border border-zinc-700 focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-300">Subtitle / Description *</label>
                  <textarea
                    rows={2}
                    required
                    placeholder="e.g. Upgrade your daily audio setup with studio noise-cancelling headphones."
                    value={form.subtitle}
                    onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                    className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-xs text-white border border-zinc-700 focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-zinc-300">Promo Badge Text</label>
                    <input
                      type="text"
                      placeholder="e.g. FESTIVE SALE • UP TO 45% OFF"
                      value={form.badge_text}
                      onChange={(e) => setForm({ ...form, badge_text: e.target.value })}
                      className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-xs text-white border border-zinc-700 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-zinc-300">Featured Showcase Category</label>
                    <select
                      value={form.featured_category}
                      onChange={(e) => setForm({ ...form, featured_category: e.target.value })}
                      className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-xs text-white border border-zinc-700 focus:outline-none"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-zinc-300">Special Price Tag</label>
                    <input
                      type="text"
                      placeholder="e.g. Starting at ₹3,499"
                      value={form.price_tag}
                      onChange={(e) => setForm({ ...form, price_tag: e.target.value })}
                      className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-xs text-white border border-zinc-700 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-zinc-300">Discount Tag</label>
                    <input
                      type="text"
                      placeholder="e.g. Up to 45% Off"
                      value={form.discount_tag}
                      onChange={(e) => setForm({ ...form, discount_tag: e.target.value })}
                      className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-xs text-white border border-zinc-700 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-zinc-300">Button CTA Text</label>
                    <input
                      type="text"
                      value={form.button_text}
                      onChange={(e) => setForm({ ...form, button_text: e.target.value })}
                      className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-xs text-white border border-zinc-700 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-zinc-300">Link Destination URL</label>
                    <input
                      type="text"
                      value={form.link_url}
                      onChange={(e) => setForm({ ...form, link_url: e.target.value })}
                      className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-xs text-white border border-zinc-700 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 text-xs font-semibold text-zinc-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.is_active}
                      onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                      className="rounded accent-indigo-600"
                    />
                    <span>Active on Storefront</span>
                  </label>

                  <div className="flex items-center gap-2 text-xs font-semibold text-zinc-300">
                    <span>Display Sequence:</span>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={form.display_order}
                      onChange={(e) => setForm({ ...form, display_order: Number(e.target.value) })}
                      className="w-16 px-2 py-1 bg-zinc-800 rounded-lg text-white border border-zinc-700 text-center"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-zinc-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white shadow-lg shadow-indigo-600/30"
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
