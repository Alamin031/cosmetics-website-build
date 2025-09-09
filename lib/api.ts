// If NEXT_PUBLIC_API_URL is not provided, skip network calls and use mock data
const API_URL = (process.env.NEXT_PUBLIC_API_URL || "").trim()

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
      id: "0",
      name: "Featured",
      slug: "featured",
      description: "Editor’s picks and customer favorites",
      image: "/elegant-cosmetics-hero-with-skincare-products.jpg",
      productCount: 3,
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
  blog: [
    {
      id: "b1",
      title: "Top Acne Treatment Strategies That Actually Work",
      slug: "top-acne-treatment-strategies",
      excerpt:
        "Struggling with acne? Discover dermatologist-approved treatments, routines, and ingredients that deliver clear results.",
      content:
        "<p>Acne can be managed effectively with a consistent routine and the right actives like salicylic acid and niacinamide...</p>",
      featuredImage: "/blog-hero-skincare-tips.jpg",
      publishedAt: "2024-01-05T09:00:00Z",
      seo: { title: "Acne Treatment Strategies", description: "Derm-approved tips", keywords: ["acne", "treatment"] },
    },
    {
      id: "b2",
      title: "How to Fade Dark Spots: A Complete Guide",
      slug: "fade-dark-spots-guide",
      excerpt:
        "Uneven tone and hyperpigmentation are common. Learn what works—from vitamin C to kojic acid and sunscreen.",
      content: "<p>Dark spots respond well to antioxidants, exfoliants, and diligent SPF usage...</p>",
      featuredImage: "/dark-spot-corrector-serum.jpg",
      publishedAt: "2024-01-12T10:30:00Z",
      seo: { title: "Fade Dark Spots", description: "Complete guide", keywords: ["dark spots", "vitamin c"] },
    },
    {
      id: "b3",
      title: "Beginner’s Anti‑Aging Routine: Start Here",
      slug: "beginners-anti-aging-routine",
      excerpt:
        "Confused by retinoids and peptides? Here’s a simple, effective routine to support youthful skin.",
      content: "<p>Start with gentle cleansers, moisturizers, and nightly retinoids as tolerated...</p>",
      featuredImage: "/anti-aging-serum.jpg",
      publishedAt: "2024-01-20T12:15:00Z",
      seo: { title: "Anti‑Aging Routine", description: "Beginner guide", keywords: ["anti-aging", "retinoid"] },
    },
  ],
}

async function apiRequest<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
  // No API base configured – return mock data immediately in dev
  if (!API_URL) {
    return getMockData<T>(endpoint)
  }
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
    let items = [...MOCK_DATA.products]
    const query = endpoint.includes("?") ? endpoint.split("?")[1] : ""
    const sp = new URLSearchParams(query)
    const category = sp.get("category")
    const featured = sp.get("featured") === "true"
    const limit = sp.get("limit") ? Number(sp.get("limit")) : undefined

    if (category) {
      if (category === "featured") {
        items = items.filter((p) => p.featured)
      } else {
        items = items.filter((p) => p.category === category)
      }
    }
    if (featured) {
      items = items.filter((p) => p.featured)
    }
    if (limit && limit > 0) {
      items = items.slice(0, limit)
    }
    return { data: items as T, success: true }
  }

  if (endpoint.startsWith("/products/")) {
    const rest = endpoint.split("/products/")[1]
    // Product reviews: /products/{id}/reviews
    if (rest && rest.includes("/reviews")) {
      const productId = rest.split("/")[0]
      const reviews = MOCK_DATA.reviews.filter((r) => r.productId === productId)
      return { data: reviews as T, success: true }
    }
    // Product by slug
    const slug = rest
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

  // Blog list and detail mock handlers
  if (endpoint === "/blog" || endpoint.startsWith("/blog?")) {
    return { data: MOCK_DATA.blog as T, success: true }
  }
  if (endpoint.startsWith("/blog/")) {
    const slug = endpoint.split("/blog/")[1]
    const post = MOCK_DATA.blog.find((p) => p.slug === slug)
    if (post) {
      return { data: post as T, success: true }
    }
  }

  // Default fallback
  return { data: null as T, success: false, message: "No mock data available" }
}

// Client-only SWR hooks were removed from this module to avoid importing React hooks on the server.
// If needed, reintroduce hooks in a separate "use client" file (e.g., lib/swr-hooks.ts) and import them only from client components.
