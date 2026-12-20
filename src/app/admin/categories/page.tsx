'use client'

import React, { useState, useEffect } from 'react'
import { FolderTree, Plus, Edit2, Trash2, X } from 'lucide-react'
import { Category, Product } from '@/types'
import { getCategories, createCategory, updateCategory, deleteCategory } from '@/lib/services/categories'
import { getProducts } from '@/lib/services/products'
import { ImageUploadField } from '@/components/admin/image-upload-field'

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
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#111111] tracking-tight">
            Manage Categories
          </h1>
          <p className="text-xs sm:text-sm text-[#666666] mt-1">
            Organize products into curated storefront collections.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 rounded-full bg-[#111111] hover:bg-black text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Category</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat) => {
          const itemCount = products.filter((p) => p.category_slug === cat.slug).length

          return (
            <div
              key={cat.id}
              className="rounded-3xl bg-white border border-black/[0.06] overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)]"
            >
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-[#F5F5F5] overflow-hidden border border-black/[0.05] flex items-center justify-center text-[#111111] shrink-0">
                    {cat.image_url ? (
                      <img src={cat.image_url} alt={cat.name} className="w-full h-full object-cover" />
                    ) : (
                      <FolderTree className="w-5 h-5" />
                    )}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleOpenEdit(cat)}
                      className="w-8 h-8 rounded-full bg-[#F5F5F5] hover:bg-[#EAEAEA] text-[#111111] flex items-center justify-center transition-colors"
                      title="Edit Category"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(cat.id)}
                      className="w-8 h-8 rounded-full bg-[#F5F5F5] hover:bg-rose-50 text-[#555555] hover:text-rose-600 flex items-center justify-center transition-colors"
                      title="Delete Category"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="font-heading font-bold text-lg text-[#111111]">{cat.name}</h3>
                  <p className="text-[11px] font-mono text-[#777777]">/{cat.slug}</p>
                </div>

                <p className="text-xs text-[#666666] line-clamp-2 leading-relaxed">
                  {cat.description || 'No description provided.'}
                </p>
              </div>

              <div className="px-6 py-4 bg-[#F8F9FA] border-t border-black/[0.05] flex items-center justify-between text-xs">
                <span className="text-[#666666]">Cataloged Products</span>
                <span className="font-semibold text-[#111111] bg-white px-3 py-1 rounded-full border border-black/[0.06]">
                  {itemCount} items
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
          />

          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative w-full max-w-lg bg-white border border-black/[0.06] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-black/[0.06]">
                <h3 className="text-xl font-heading font-extrabold text-[#111111]">
                  {editingCategory ? 'Edit Category' : 'Add Category'}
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
                  <label className="text-xs font-semibold text-[#111111]">Category Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Gaming & Accessories"
                    value={form.name}
                    onChange={(e) => {
                      const name = e.target.value
                      setForm({
                        ...form,
                        name,
                        slug: form.slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                      })
                    }}
                    className="w-full px-4 py-2.5 bg-[#F8F9FA] rounded-2xl text-xs text-[#111111] border border-black/[0.08] focus:border-[#111111] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#111111]">URL Slug *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. gaming"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#F8F9FA] rounded-2xl text-xs text-[#111111] border border-black/[0.08] focus:outline-none"
                  />
                </div>

                <ImageUploadField
                  label="Category Image"
                  value={form.image_url}
                  onChange={(url) => setForm({ ...form, image_url: url })}
                  aspectClass="aspect-square"
                  recommendedDimensions="800 × 800 px"
                  aspectRatioLabel="1:1 square"
                  maxSizeMB={2}
                  required
                />

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#111111]">Description</label>
                  <textarea
                    rows={2}
                    placeholder="Short description for collection preview..."
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#F8F9FA] rounded-2xl text-xs text-[#111111] border border-black/[0.08] focus:outline-none"
                  />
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
