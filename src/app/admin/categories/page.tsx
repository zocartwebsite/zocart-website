'use client'

import React, { useState, useEffect } from 'react'
import {
  FolderTree,
  Plus,
  Edit2,
  Trash2,
  X,
  Check,
  Laptop,
  Shirt,
  Footprints,
  Home,
  Sparkles,
  Watch,
} from 'lucide-react'
import { Category, Product } from '@/types'
import { getCategories, createCategory, updateCategory, deleteCategory } from '@/lib/services/categories'
import { getProducts } from '@/lib/services/products'

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [form, setForm] = useState({
    name: '',
    slug: '',
    description: '',
    image_url: '',
    icon: 'Sparkles',
    is_featured: true,
  })

  useEffect(() => {
    async function load() {
      const [c, p] = await Promise.all([getCategories(), getProducts()])
      setCategories(c)
      setProducts(p)
    }
    load()
  }, [])

  const handleOpenAdd = () => {
    setEditingCategory(null)
    setForm({
      name: '',
      slug: '',
      description: '',
      image_url: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=800&auto=format&fit=crop',
      icon: 'Laptop',
      is_featured: true,
    })
    setIsModalOpen(true)
  }

  const handleOpenEdit = (c: Category) => {
    setEditingCategory(c)
    setForm({
      name: c.name,
      slug: c.slug,
      description: c.description || '',
      image_url: c.image_url || '',
      icon: c.icon || 'Laptop',
      is_featured: c.is_featured || false,
    })
    setIsModalOpen(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (editingCategory) {
      const res = await updateCategory(editingCategory.id, {
        name: form.name,
        slug: form.slug,
        description: form.description,
        image_url: form.image_url,
        icon: form.icon,
        is_featured: form.is_featured,
      })
      if (res.data) {
        setCategories((prev) => prev.map((item) => (item.id === res.data!.id ? res.data! : item)))
      }
    } else {
      const res = await createCategory({
        name: form.name,
        slug: form.slug || form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        description: form.description,
        image_url: form.image_url,
        icon: form.icon,
        is_featured: form.is_featured,
      })
      if (res.data) {
        setCategories((prev) => [...prev, res.data!])
      }
    }

    setIsModalOpen(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this category?')) return
    await deleteCategory(id)
    setCategories((prev) => prev.filter((c) => c.id !== id))
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Category Management
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Organize products into intuitive collections for storefront discovery.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Category</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => {
          const itemCount = products.filter((p) => p.category_slug === cat.slug).length

          return (
            <div
              key={cat.id}
              className="p-6 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <FolderTree className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenEdit(cat)}
                      className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
                      title="Edit Category"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(cat.id)}
                      className="p-2 rounded-xl bg-zinc-800 hover:bg-rose-950/60 text-zinc-300 hover:text-rose-400 transition-colors"
                      title="Delete Category"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg text-white">{cat.name}</h3>
                  <p className="text-[11px] font-mono text-zinc-500">/{cat.slug}</p>
                </div>

                <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                  {cat.description || 'No description provided.'}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-800 flex items-center justify-between text-xs">
                <span className="text-zinc-500">Products Cataloged</span>
                <span className="font-bold text-indigo-400 bg-indigo-950/60 px-2.5 py-1 rounded-lg border border-indigo-800/60">
                  {itemCount} items
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Add / Edit Category Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto animate-in fade-in duration-200">
          <div
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                <h3 className="text-xl font-black text-white">
                  {editingCategory ? 'Edit Category' : 'Add New Category'}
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
                  <label className="text-xs font-bold text-zinc-300">Category Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Gaming & PC Accessories"
                    value={form.name}
                    onChange={(e) => {
                      const name = e.target.value
                      setForm({
                        ...form,
                        name,
                        slug: form.slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                      })
                    }}
                    className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-xs text-white border border-zinc-700 focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-300">URL Slug *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. gaming-pc"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-xs text-white border border-zinc-700 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-300">Banner Image URL *</label>
                  <input
                    type="url"
                    required
                    value={form.image_url}
                    onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                    className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-xs text-white border border-zinc-700 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-300">Description</label>
                  <textarea
                    rows={2}
                    placeholder="Short description for collection preview..."
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-xs text-white border border-zinc-700 focus:outline-none"
                  />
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
                    {editingCategory ? 'Save Changes' : 'Create Category'}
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
