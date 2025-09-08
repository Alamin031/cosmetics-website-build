const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"

// Generic API response type
export interface ApiResponse<T = any> {
  data: T
  message?: string
  success: boolean
}

// Product types
export interface Product {
  id: string
  title: string
  description: string
  price: number
  images: string[]
  category: string
  slug: string
  inStock: boolean
  featured?: boolean
}

// Category types
export interface Category {
  id: string
  name: string
  slug: string
  description: string
  image: string
  productCount: number
}

// Review types
export interface Review {
  id: string
  productId: string
  customerName: string
  rating: number
  comment: string
  createdAt: string
}

// Blog types
export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  featuredImage: string
  publishedAt: string
  seo: {
    title: string
    description: string
    keywords: string[]
  }
}

// WhatsApp integration
export async function logWhatsappEvent(productId: string, productTitle: string): Promise<ApiResponse> {
  return apiRequest("/crm/events", {
    method: "POST",
    body: JSON.stringify({
      type: "whatsapp_chat",
      productId,
      productTitle,
      source: "frontend",
      timestamp: new Date().toISOString(),
    }),
  })
}

// Contact form submission
export async function submitContactForm(data: {
  name: string
  email: string
  message: string
  phone?: string
}): Promise<ApiResponse> {
  return apiRequest("/crm/leads", {
    method: "POST",
    body: JSON.stringify({
      ...data,
      source: "contact_form",
      timestamp: new Date().toISOString(),
    }),
  })
}

// Hero banner data
export async function getHeroBanner(): Promise<
  ApiResponse<{
    title: string
    subtitle: string
    image: string
    ctaText: string
    ctaLink: string
  }>
> {
  return apiRequest("/content/hero-banner")
}

// Cart functionality
export interface CartItem {
  productId: string
  quantity: number
  price: number
}

export async function addToCart(item: CartItem): Promise<ApiResponse> {
  return apiRequest("/cart/add", {
    method: "POST",
    body: JSON.stringify(item),
  })
}

export async function getCart(): Promise<ApiResponse<CartItem[]>> {
  return apiRequest<CartItem[]>("/cart")
}

// Newsletter subscription
export async function subscribeNewsletter(email: string): Promise<ApiResponse> {
  return apiRequest("/newsletter/subscribe", {
    method: "POST",
    body: JSON.stringify({
      email,
      source: "website",
      timestamp: new Date().toISOString(),
    }),
  })
}

// Search functionality
export async function searchProducts(
  query: string,
  filters?: {
    category?: string
    minPrice?: number
    maxPrice?: number
    sortBy?: string
  },
): Promise<ApiResponse<Product[]>> {
  const searchParams = new URLSearchParams()
  searchParams.set("q", query)

  if (filters?.category) searchParams.set("category", filters.category)
  if (filters?.minPrice) searchParams.set("minPrice", filters.minPrice.toString())
  if (filters?.maxPrice) searchParams.set("maxPrice", filters.maxPrice.toString())
  if (filters?.sortBy) searchParams.set("sortBy", filters.sortBy)

  return apiRequest<Product[]>(`/search/products?${searchParams.toString()}`)
}

// Product API functions
export async function getProducts(params?: {
  category?: string
  featured?: boolean
  limit?: number
  page?: number
}): Promise<ApiResponse<Product[]>> {
  const searchParams = new URLSearchParams()
  if (params?.category) searchParams.set("category", params.category)
  if (params?.featured) searchParams.set("featured", "true")
  if (params?.limit) searchParams.set("limit", params.limit.toString())
  if (params?.page) searchParams.set("page", params.page.toString())

  const query = searchParams.toString()
  return apiRequest<Product[]>(`/products${query ? `?${query}` : ""}`)
}

export async function getProduct(slug: string): Promise<ApiResponse<Product>> {
  return apiRequest<Product>(`/products/${slug}`)
}

// Category API functions
export async function getCategories(): Promise<ApiResponse<Category[]>> {
  return apiRequest<Category[]>("/categories")
}

export async function getCategory(slug: string): Promise<ApiResponse<Category>> {
  return apiRequest<Category>(`/categories/${slug}`)
}

// Review API functions
export async function getProductReviews(productId: string): Promise<ApiResponse<Review[]>> {
  return apiRequest<Review[]>(`/products/${productId}/reviews`)
}

export async function getFeaturedReviews(limit = 6): Promise<ApiResponse<Review[]>> {
  return apiRequest<Review[]>(`/reviews/featured?limit=${limit}`)
}

// Blog API functions
export async function getBlogPosts(params?: {
  limit?: number
  page?: number
}): Promise<ApiResponse<BlogPost[]>> {
  const searchParams = new URLSearchParams()
  if (params?.limit) searchParams.set("limit", params.limit.toString())
  if (params?.page) searchParams.set("page", params.page.toString())

  const query = searchParams.toString()
  return apiRequest<BlogPost[]>(`/blog${query ? `?${query}` : ""}`)
}

export async function getBlogPost(slug: string): Promise<ApiResponse<BlogPost>> {
  return apiRequest<BlogPost>(`/blog/${slug}`)
}

class APIError extends Error {
  constructor(
    message: string,
    public status: number,
    public endpoint: string,
  ) {
    super(message)
    this.name = "APIError"
  }
}

const MOCK_DATA = {
  heroBanner: {
    title: "Transform Your Skin",
    subtitle: "Discover premium skincare solutions for acne, dark spots, melasma, and anti-aging",
    image: "/elegant-cosmetics-hero-with-skincare-products.jpg",
    ctaText: "Shop Now",
    ctaLink: "/category/featured",
  },
  categories: [
    {
      id: "1",
      name: "Acne Treatment",
      slug: "acne",
      description: "Effective solutions for acne-prone skin",
      image: "/acne-treatment-skincare.jpg",
      productCount: 12,
    },
    {
      id: "2",
      name: "Dark Spot Correction",
      slug: "dark-spots",
      description: "Brighten and even your skin tone",
      image: "/dark-spot-corrector-serum.jpg",
      productCount: 8,
    },
    {
      id: "3",
      name: "Melasma Care",
      slug: "melasma",
      description: "Specialized treatment for melasma",
      image: "/melasma-treatment-cream.jpg",
      productCount: 6,
    },
    {
      id: "4",
      name: "Whitening",
      slug: "whitening",
      description: "Safe and effective skin brightening",
      image: "/skin-whitening-products.jpg",
      productCount: 10,
    },
    {
      id: "5",
      name: "Anti-Aging",
      slug: "anti-aging",
      description: "Turn back time with our anti-aging range",
      image: "/anti-aging-skincare-serum.jpg",
      productCount: 15,
    },
  ],
  reviews: [
    {
      id: "1",
      productId: "1",
      customerName: "Sarah Johnson",
      rating: 5,
      comment: "Amazing results! My skin has never looked better. The acne treatment worked wonders.",
      createdAt: "2024-01-15T10:30:00Z",
    },
    {
      id: "2",
      productId: "2",
      customerName: "Maria Garcia",
      rating: 5,
      comment: "The dark spot corrector is incredible. I saw results in just 2 weeks!",
      createdAt: "2024-01-10T14:20:00Z",
    },
    {
      id: "3",
      productId: "3",
      customerName: "Jennifer Lee",
      rating: 4,
      comment: "Great anti-aging serum. My fine lines are much less visible now.",
      createdAt: "2024-01-08T09:15:00Z",
    },
  ],
  products: [
    {
      id: "1",
      title: "Advanced Acne Treatment Serum",
      description: "Powerful acne-fighting serum with salicylic acid and niacinamide",
      price: 49.99,
      images: ["/acne-treatment-serum.jpg"],
      category: "acne",
      slug: "advanced-acne-treatment-serum",
      inStock: true,
      featured: true,
    },
    {
      id: "2",
      title: "Dark Spot Corrector",
      description: "Intensive dark spot treatment with vitamin C and kojic acid",
      price: 39.99,
      images: ["/dark-spot-corrector.jpg"],
      category: "dark-spots",
      slug: "dark-spot-corrector",
      inStock: true,
      featured: true,
    },
    {
      id: "3",
      title: "Anti-Aging Renewal Serum",
      description: "Premium anti-aging serum with retinol and peptides",
      price: 79.99,
      images: ["/anti-aging-serum.jpg"],
      category: "anti-aging",
      slug: "anti-aging-renewal-serum",
      inStock: true,
      featured: true,
    },
  ],
}

async function apiRequest<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
  const maxRetries = 2
  let lastError: Error | null = null

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        headers: {
          "Content-Type": "application/json",
          ...options?.headers,
        },
        ...options,
      })

      if (!response.ok) {
        throw new APIError(`API Error: ${response.status} ${response.statusText}`, response.status, endpoint)
      }

      return await response.json()
    } catch (error) {
      lastError = error as Error

      // Don't retry on client errors (4xx) or network errors
      if (error instanceof APIError && error.status >= 400 && error.status < 500) {
        break
      }

      // For network errors, break early to avoid long delays
      if (error instanceof TypeError && error.message.includes("fetch")) {
        break
      }

      // Wait before retrying (shorter backoff)
      if (attempt < maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, 500))
      }
    }
  }

  console.warn(
    `API Request failed, using mock data for ${endpoint}:`,
    lastError ? lastError.message : "unknown error"
  )
  return getMockData<T>(endpoint)
}

function getMockData<T>(endpoint: string): ApiResponse<T> {
  if (endpoint === "/content/hero-banner") {
    return { data: MOCK_DATA.heroBanner as T, success: true }
  }

  if (endpoint === "/categories") {
    return { data: MOCK_DATA.categories as T, success: true }
  }

  if (endpoint.includes("/reviews/featured")) {
    return { data: MOCK_DATA.reviews as T, success: true }
  }

  if (endpoint === "/products" || endpoint.includes("/products?")) {
    return { data: MOCK_DATA.products as T, success: true }
  }

  if (endpoint.startsWith("/products/")) {
    const slug = endpoint.split("/products/")[1]
    const product = MOCK_DATA.products.find((p) => p.slug === slug)
    if (product) {
      return { data: product as T, success: true }
    }
  }

  if (endpoint.startsWith("/categories/")) {
    const slug = endpoint.split("/categories/")[1]
    const category = MOCK_DATA.categories.find((c) => c.slug === slug)
    if (category) {
      return { data: category as T, success: true }
    }
  }

  if (endpoint.includes("/crm/") || endpoint.includes("/newsletter/") || endpoint.includes("/cart/")) {
    return { data: null as T, success: true, message: "Mock response - backend not available" }
  }

  // Default fallback
  return { data: null as T, success: false, message: "No mock data available" }
}

import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function useProducts(params?: {
  category?: string
  featured?: boolean
  limit?: number
  page?: number
}) {
  const searchParams = new URLSearchParams()
  if (params?.category) searchParams.set("category", params.category)
  if (params?.featured) searchParams.set("featured", "true")
  if (params?.limit) searchParams.set("limit", params.limit.toString())
  if (params?.page) searchParams.set("page", params.page.toString())

  const query = searchParams.toString()
  const key = `${API_URL}/products${query ? `?${query}` : ""}`

  return useSWR<ApiResponse<Product[]>>(key, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 60000, // 1 minute
  })
}

export function useProduct(slug: string) {
  return useSWR<ApiResponse<Product>>(slug ? `${API_URL}/products/${slug}` : null, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 300000, // 5 minutes
  })
}

export function useCategories() {
  return useSWR<ApiResponse<Category[]>>(`${API_URL}/categories`, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 300000, // 5 minutes
  })
}

export function useBlogPosts(params?: {
  limit?: number
  page?: number
}) {
  const searchParams = new URLSearchParams()
  if (params?.limit) searchParams.set("limit", params.limit.toString())
  if (params?.page) searchParams.set("page", params.page.toString())

  const query = searchParams.toString()
  const key = `${API_URL}/blog${query ? `?${query}` : ""}`

  return useSWR<ApiResponse<BlogPost[]>>(key, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 60000, // 1 minute
  })
}

export function useBlogPost(slug: string) {
  return useSWR<ApiResponse<BlogPost>>(slug ? `${API_URL}/blog/${slug}` : null, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 300000, // 5 minutes
  })
}
