import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BlogPost } from "@/components/blog-post"
import { RelatedBlogPosts } from "@/components/related-blog-posts"
import { getBlogPost, getBlogPosts } from "@/lib/api"

interface BlogPostPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  try {
  const { slug } = await params
  const [postResponse, relatedResponse] = await Promise.all([getBlogPost(slug), getBlogPosts({ limit: 3 })])

    const post = postResponse.data
    const relatedPosts = relatedResponse.data.filter((p) => p.id !== post.id).slice(0, 3)

    return (
      <>
        <div className="min-h-screen bg-background">
          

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

          
          
        </div>
      </>
    )
  } catch (error) {
    console.error("Failed to load blog post:", error)
    notFound()
  }
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  try {
  const { slug } = await params
  const postResponse = await getBlogPost(slug)
    const post = postResponse.data
    return {
      title: post.title,
      description: post.excerpt,
      openGraph: {
        type: "article",
        title: post.title,
        description: post.excerpt,
        images: [{ url: post.featuredImage, width: 1200, height: 630, alt: post.title }],
      },
      alternates: {
        canonical: `/blog/${post.slug}`,
      },
    }
  } catch {
    return { title: "Blog Post" }
  }
}
