'use client'

import React, { useState, useEffect } from 'react'
import {
  Package,
  Plus,
  Search,
  Trash2,
  Edit2,
  X,
  Check,
  Upload,
  AlertCircle,
  ExternalLink,
  Flame,
} from 'lucide-react'
import { Product, Category } from '@/types'
import { getProducts, createProduct, updateProduct, deleteProduct } from '@/lib/services/products'
import { getCategories } from '@/lib/services/categories'

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [search, setSearch] = useState('')
  const [selectedCat, setSelectedCat] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  // Modal State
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
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Product Management
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Create, edit, manage inventory stocks, and set pricing.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:max-w-sm">
          <input
            type="text"
            placeholder="Search products by title, SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-zinc-800 text-xs rounded-xl text-white placeholder:text-zinc-500 border border-transparent focus:border-indigo-500 focus:outline-none"
          />
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <select
            value={selectedCat}
            onChange={(e) => setSelectedCat(e.target.value)}
            className="w-full sm:w-auto px-4 py-2 bg-zinc-800 text-xs font-bold text-zinc-300 rounded-xl border border-zinc-700 focus:outline-none"
          >
            <option value="all">All Categories ({products.length})</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Product Table */}
      <div className="p-6 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-zinc-950/60 uppercase text-[10px] font-bold tracking-wider text-zinc-400">
              <tr>
                <th className="py-3 px-4 rounded-l-xl">Product</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Price</th>
                <th className="py-3 px-4">Stock</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 rounded-r-xl text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {filtered.map((product) => (
                <tr key={product.id} className="hover:bg-zinc-800/50 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="w-12 h-12 rounded-xl object-cover border border-zinc-800 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-white truncate max-w-xs">{product.title}</p>
                        <p className="text-[10px] text-zinc-500 font-mono">SKU: {product.sku || 'N/A'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 capitalize">{product.category_slug}</td>
                  <td className="py-3.5 px-4 font-bold text-white">
                    ₹{product.price.toLocaleString('en-IN')}
                    {product.original_price && (
                      <span className="block text-[10px] text-zinc-500 line-through">
                        ₹{product.original_price.toLocaleString('en-IN')}
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`font-bold ${product.stock <= 15 ? 'text-rose-400' : 'text-zinc-200'}`}>
                      {product.stock} units
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    {product.stock > 0 ? (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        Active
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                        Out of stock
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleOpenEdit(product)}
                        className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
                        title="Edit Product"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="p-2 rounded-xl bg-zinc-800 hover:bg-rose-950/60 text-zinc-300 hover:text-rose-400 transition-colors"
                        title="Delete Product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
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
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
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
                  <label className="text-xs font-bold text-zinc-300">Product Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apex Wireless Noise Cancelling Headphones"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-xs text-white border border-zinc-700 focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-zinc-300">Category *</label>
                    <select
                      value={form.category_slug}
                      onChange={(e) => setForm({ ...form, category_slug: e.target.value })}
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
                    <label className="text-xs font-bold text-zinc-300">SKU Code</label>
                    <input
                      type="text"
                      value={form.sku}
                      onChange={(e) => setForm({ ...form, sku: e.target.value })}
                      className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-xs text-white border border-zinc-700 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-zinc-300">Selling Price (₹) *</label>
                    <input
                      type="number"
                      required
                      placeholder="12999"
                      value={form.price}
                      onChange={(e) => setForm({ ...form, price: e.target.value })}
                      className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-xs text-white border border-zinc-700 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-zinc-300">Original Price (₹)</label>
                    <input
                      type="number"
                      placeholder="18999"
                      value={form.original_price}
                      onChange={(e) => setForm({ ...form, original_price: e.target.value })}
                      className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-xs text-white border border-zinc-700 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-zinc-300">Stock Inventory</label>
                    <input
                      type="number"
                      value={form.stock}
                      onChange={(e) => setForm({ ...form, stock: e.target.value })}
                      className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-xs text-white border border-zinc-700 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-zinc-300">Thumbnail Image URL *</label>
                    <input
                      type="url"
                      required
                      value={form.thumbnail}
                      onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
                      className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-xs text-white border border-zinc-700 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-300">Description</label>
                  <textarea
                    rows={3}
                    placeholder="Product specifications, craftsmanship details..."
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full px-4 py-2.5 bg-zinc-800 rounded-xl text-xs text-white border border-zinc-700 focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 text-xs font-semibold text-zinc-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.is_featured}
                      onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
                      className="rounded accent-indigo-600"
                    />
                    <span>Featured on Home</span>
                  </label>

                  <label className="flex items-center gap-2 text-xs font-semibold text-zinc-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.is_trending}
                      onChange={(e) => setForm({ ...form, is_trending: e.target.checked })}
                      className="rounded accent-indigo-600"
                    />
                    <span>Mark as Trending Hot Deal</span>
                  </label>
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
