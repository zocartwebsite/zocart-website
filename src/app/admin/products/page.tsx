'use client'

import React, { useState, useEffect } from 'react'
import { Plus, Search, Trash2, Edit2, X } from 'lucide-react'
import { Product, Category } from '@/types'
import { getProducts, createProduct, updateProduct, deleteProduct } from '@/lib/services/products'
import { getCategories } from '@/lib/services/categories'
import { ImageUploadField } from '@/components/admin/image-upload-field'

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [search, setSearch] = useState('')
  const [selectedCat, setSelectedCat] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [form, setForm] = useState({
    title: '',
    category_slug: 'electronics',
    price: '',
    original_price: '',
    stock: '25',
    sku: '',
    thumbnail: '',
    description: '',
    tags: '',
    is_featured: false,
    is_trending: false,
  })

  useEffect(() => {
    async function load() {
      const [p, c] = await Promise.all([getProducts(), getCategories()])
      setProducts(p)
      setCategories(c)
      setIsLoading(false)
    }
    load()
  }, [])

  const handleOpenAdd = () => {
    setEditingProduct(null)
    setForm({
      title: '',
      category_slug: categories[0]?.slug || 'electronics',
      price: '',
      original_price: '',
      stock: '20',
      sku: `ZOC-${Math.floor(1000 + Math.random() * 9000)}`,
      thumbnail: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop',
      description: '',
      tags: 'Featured, Luxury, New',
      is_featured: true,
      is_trending: false,
    })
    setIsModalOpen(true)
  }

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p)
    setForm({
      title: p.title,
      category_slug: p.category_slug || 'electronics',
      price: String(p.price),
      original_price: p.original_price ? String(p.original_price) : '',
      stock: String(p.stock),
      sku: p.sku || '',
      thumbnail: p.thumbnail,
      description: p.description,
      tags: p.tags?.join(', ') || '',
      is_featured: p.is_featured || false,
      is_trending: p.is_trending || false,
    })
    setIsModalOpen(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    const priceNum = parseFloat(form.price)
    const origPriceNum = form.original_price ? parseFloat(form.original_price) : undefined
    const stockNum = parseInt(form.stock) || 0
    const tagsArr = form.tags.split(',').map((t) => t.trim()).filter(Boolean)

    if (editingProduct) {
      const res = await updateProduct(editingProduct.id, {
        title: form.title,
        category_slug: form.category_slug,
        price: priceNum,
        original_price: origPriceNum,
        stock: stockNum,
        sku: form.sku,
        thumbnail: form.thumbnail,
        description: form.description,
        tags: tagsArr,
        is_featured: form.is_featured,
        is_trending: form.is_trending,
      })
      if (res.data) {
        setProducts((prev) => prev.map((item) => (item.id === res.data!.id ? res.data! : item)))
      }
    } else {
      const res = await createProduct({
        title: form.title,
        category_slug: form.category_slug,
        price: priceNum,
        original_price: origPriceNum,
        stock: stockNum,
        sku: form.sku,
        thumbnail: form.thumbnail,
        images: [form.thumbnail],
        description: form.description,
        tags: tagsArr,
        is_featured: form.is_featured,
        is_trending: form.is_trending,
      })
      if (res.data) {
        setProducts((prev) => [res.data!, ...prev])
      }
    }

    setIsModalOpen(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return
    await deleteProduct(id)
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  const filtered = products.filter((p) => {
    const matchSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.sku?.toLowerCase().includes(search.toLowerCase())
    const matchCat = selectedCat === 'all' || p.category_slug === selectedCat
    return matchSearch && matchCat
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#111111] tracking-tight">
            Manage Products
          </h1>
          <p className="text-xs sm:text-sm text-[#666666] mt-1">
            Create, edit, update stock, and manage product pricing.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 rounded-full bg-[#111111] hover:bg-black text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Search & Filter */}
      <div className="p-4 rounded-3xl bg-white border border-black/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:max-w-sm">
          <Search className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by title or SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#F5F5F5] text-xs rounded-full text-[#111111] placeholder:text-[#888888] border border-transparent focus:border-[#111111]/20 focus:bg-white focus:outline-none"
          />
        </div>

        <select
          value={selectedCat}
          onChange={(e) => setSelectedCat(e.target.value)}
          className="w-full sm:w-auto px-4 py-2 bg-[#F5F5F5] text-xs font-semibold text-[#111111] rounded-full border border-transparent focus:outline-none"
        >
          <option value="all">All Categories ({products.length})</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="rounded-3xl bg-white border border-black/[0.06] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[640px]">
            <thead className="bg-[#F8F9FA] uppercase text-[10px] font-bold tracking-wider text-[#777777] border-b border-black/[0.05]">
              <tr>
                <th className="py-3.5 px-6">Product</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Price</th>
                <th className="py-3.5 px-4">Stock</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.05]">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-[#777777]">
                    Loading products...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-[#777777]">
                    No products match your search.
                  </td>
                </tr>
              ) : (
                filtered.map((product) => (
                  <tr key={product.id} className="hover:bg-[#F8F9FA] transition-colors">
                    <td className="py-3.5 px-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.thumbnail}
                          alt={product.title}
                          className="w-11 h-11 rounded-2xl object-cover bg-[#F5F5F5] shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-[#111111] truncate max-w-xs">
                            {product.title}
                          </p>
                          <p className="text-[10px] text-[#777777] font-mono">
                            {product.sku || 'N/A'}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 capitalize text-[#555555]">
                      {product.category_slug?.replace('-', ' ')}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#111111]">
                      ₹{product.price.toLocaleString('en-IN')}
                      {product.original_price && (
                        <span className="block text-[10px] font-normal text-[#888888] line-through">
                          ₹{product.original_price.toLocaleString('en-IN')}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`font-semibold ${product.stock <= 15 ? 'text-amber-700' : 'text-[#333333]'
                          }`}
                      >
                        {product.stock} units
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      {product.stock > 0 ? (
                        <span className="px-3 py-1 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Active
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full text-[10px] font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                          Out of stock
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenEdit(product)}
                          className="w-8 h-8 rounded-full bg-[#F5F5F5] hover:bg-[#EAEAEA] text-[#111111] flex items-center justify-center transition-colors"
                          title="Edit Product"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="w-8 h-8 rounded-full bg-[#F5F5F5] hover:bg-rose-50 text-[#555555] hover:text-rose-600 flex items-center justify-center transition-colors"
                          title="Delete Product"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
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
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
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
                  <label className="text-xs font-semibold text-[#111111]">Product Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apex Wireless Noise Cancelling Headphones"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#F8F9FA] rounded-2xl text-xs text-[#111111] border border-black/[0.08] focus:border-[#111111] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#111111]">Category *</label>
                    <select
                      value={form.category_slug}
                      onChange={(e) => setForm({ ...form, category_slug: e.target.value })}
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
                    <label className="text-xs font-semibold text-[#111111]">SKU Code</label>
                    <input
                      type="text"
                      value={form.sku}
                      onChange={(e) => setForm({ ...form, sku: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#F8F9FA] rounded-2xl text-xs text-[#111111] border border-black/[0.08] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#111111]">Selling Price (₹) *</label>
                    <input
                      type="number"
                      required
                      placeholder="12999"
                      value={form.price}
                      onChange={(e) => setForm({ ...form, price: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#F8F9FA] rounded-2xl text-xs text-[#111111] border border-black/[0.08] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#111111]">Original Price (₹)</label>
                    <input
                      type="number"
                      placeholder="18999"
                      value={form.original_price}
                      onChange={(e) => setForm({ ...form, original_price: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#F8F9FA] rounded-2xl text-xs text-[#111111] border border-black/[0.08] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-xs font-semibold text-[#111111]">Stock Inventory</label>
                    <input
                      type="number"
                      value={form.stock}
                      onChange={(e) => setForm({ ...form, stock: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#F8F9FA] rounded-2xl text-xs text-[#111111] border border-black/[0.08] focus:outline-none"
                    />
                  </div>
                </div>

                <ImageUploadField
                  label="Product Image"
                  value={form.thumbnail}
                  onChange={(url) => setForm({ ...form, thumbnail: url })}
                  aspectClass="aspect-square"
                  recommendedDimensions="1000 × 1000 px"
                  aspectRatioLabel="1:1 square"
                  maxSizeMB={2}
                  required
                  helperNote="Use clean neutral or white background for best storefront look."
                />

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#111111]">Description</label>
                  <textarea
                    rows={3}
                    placeholder="Product specifications, materials, and details..."
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#F8F9FA] rounded-2xl text-xs text-[#111111] border border-black/[0.08] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-1">
                  <label className="flex items-center gap-2 text-xs font-medium text-[#111111] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.is_featured}
                      onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
                      className="rounded accent-[#111111]"
                    />
                    <span>Featured on Home</span>
                  </label>

                  <label className="flex items-center gap-2 text-xs font-medium text-[#111111] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.is_trending}
                      onChange={(e) => setForm({ ...form, is_trending: e.target.checked })}
                      className="rounded accent-[#111111]"
                    />
                    <span>Trending</span>
                  </label>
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
                    {editingProduct ? 'Save Changes' : 'Create Product'}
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
