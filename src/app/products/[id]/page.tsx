import React from 'react'
import { notFound } from 'next/navigation'
import { getProductByIdOrSlug, getProducts } from '@/lib/services/products'
import { ProductDetailView } from '@/components/storefront/product-detail-view'

interface ProductPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = await params
  const [product, allProducts] = await Promise.all([
    getProductByIdOrSlug(id),
    getProducts(),
  ])

  if (!product) {
    notFound()
  }

  const relatedProducts = allProducts.filter(
    (p) => p.id !== product.id && p.category_slug === product.category_slug
  )

  return (
    <ProductDetailView
      product={product}
      relatedProducts={relatedProducts.length > 0 ? relatedProducts : allProducts.filter((p) => p.id !== product.id)}
    />
  )
}
