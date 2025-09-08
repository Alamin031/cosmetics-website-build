import { Suspense } from "react"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { BlogPost } from "@/components/blog-post"
import { RelatedBlogPosts } from "@/components/related-blog-posts"
import { BlogSEO } from "@/components/seo-head"
import { getBlogPost, getBlogPosts } from "@/lib/api"

interface BlogPostPageProps {
  params: {
    slug: string
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  try {
    const [postResponse, relatedResponse] = await Promise.all([getBlogPost(params.slug), getBlogPosts({ limit: 3 })])

    const post = postResponse.data
    const relatedPosts = relatedResponse.data.filter((p) => p.id !== post.id).slice(0, 3)

    return (
      <>
        <BlogSEO post={post} />

        <div className="min-h-screen bg-background">
          <Navbar />

          <main>
            <Suspense fallback={<div className="h-96 bg-muted animate-pulse" />}>
              <BlogPost post={post} />
            </Suspense>

            {relatedPosts.length > 0 && (
              <div className="container mx-auto px-4 py-12">
                <Suspense fallback={<div className="h-64 bg-muted animate-pulse rounded-lg" />}>
                  <RelatedBlogPosts posts={relatedPosts} />
                </Suspense>
              </div>
            )}
          </main>

          <Footer />
          <WhatsAppFloat />
        </div>
      </>
    )
  } catch (error) {
    console.error("Failed to load blog post:", error)
    notFound()
  }
}
