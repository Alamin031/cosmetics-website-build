import { Suspense } from "react"
import type { Metadata } from "next"
import { BlogHero } from "@/components/blog-hero"
import { BlogGrid } from "@/components/blog-grid"
import { BlogCategories } from "@/components/blog-categories"
import { getBlogPosts } from "@/lib/api"
export const metadata: Metadata = {
  title: "Skincare Blog - Expert Tips & Advice | Orbit25 Cosmetics",
  description:
    "Discover expert skincare tips, product guides, and beauty advice from our dermatology experts. Learn about acne treatment, anti-aging, and more.",
  openGraph: {
    title: "Skincare Blog - Expert Tips & Advice",
    description: "Expert skincare tips and beauty advice from Orbit25",
    images: [
      { url: "/blog-hero-skincare-tips.jpg", width: 1200, height: 630, alt: "Skincare Blog" },
    ],
    type: "website",
  },
  keywords: [
    "skincare blog",
    "beauty tips",
    "acne treatment",
    "anti-aging",
    "skincare routine",
    "cosmetics advice",
  ],
}

interface BlogPageProps {
  searchParams: {
    page?: string
    category?: string
  }
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const page = searchParams.page ? Number.parseInt(searchParams.page) : 1

  try {
  const response = await getBlogPosts({ page, limit: 12 })
  const posts = Array.isArray(response.data) ? response.data : []

    return (
      <>
        <div className="min-h-screen bg-background">
          

          <main>
            <BlogHero />

            <div className="container mx-auto px-4 py-12">
              <div className="grid lg:grid-cols-4 gap-8">
                {/* Sidebar */}
                <div className="lg:col-span-1">
                  <Suspense fallback={<div className="h-64 bg-muted animate-pulse rounded-lg" />}>
                    <BlogCategories />
                  </Suspense>
                </div>

                {/* Blog Posts */}
                <div className="lg:col-span-3">
                  <Suspense fallback={<div className="h-96 bg-muted animate-pulse rounded-lg" />}>
                    <BlogGrid posts={posts} />
                  </Suspense>
                </div>
              </div>
            </div>
          </main>

          
          
        </div>
      </>
    )
  } catch (error) {
    console.error("Failed to load blog posts:", error)
    return (
      <div className="min-h-screen bg-background">
        
        <main className="container mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="font-serif font-bold text-3xl text-foreground mb-4">Blog Unavailable</h1>
            <p className="text-muted-foreground">Sorry, we're having trouble loading the blog posts right now.</p>
          </div>
        </main>
        
      </div>
    )
  }
}
