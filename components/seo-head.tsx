"use client"

// Deprecated: next-seo usage removed. This file now exports no-op components
// because all SEO is handled via Next.js Metadata API in app router.

interface SEOHeadProps {
  title: string
  description: string
  canonical?: string
  openGraph?: {
    title?: string
    description?: string
    images?: Array<{
      url: string
      width?: number
      height?: number
      alt?: string
    }>
    type?: string
  }
  keywords?: string[]
  breadcrumbs?: Array<{
    name: string
    url: string
  }>
  noindex?: boolean
  schema?: any
}

export function SEOHead(_: SEOHeadProps) {
  return null
}

// Product-specific SEO component
interface ProductSEOProps {
  product: {
    title: string
    description: string
    price: number
    images: string[]
    slug: string
  }
}

export function ProductSEO(_: ProductSEOProps) { return null }

// Blog post SEO component
interface BlogSEOProps {
  post: {
    title: string
    excerpt: string
    slug: string
    featuredImage: string
    publishedAt: string
    seo?: {
      title?: string
      description?: string
      keywords?: string[]
    }
  }
}

export function BlogSEO(_: BlogSEOProps) { return null }

// Category-specific SEO component
interface CategorySEOProps {
  category: {
    name: string
    description: string
    slug: string
    image: string
    productCount: number
  }
}

export function CategorySEO(_: CategorySEOProps) { return null }
