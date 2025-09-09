import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ProductDetails } from "@/components/product-details"
import { ProductReviews } from "@/components/product-reviews"
import { RelatedProducts } from "@/components/related-products"
import { getProduct, getProducts } from "@/lib/api"

export const revalidate = 60

interface ProductPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  try {
  const { slug } = await params
  const productResponse = await getProduct(slug)
    const product = productResponse.data

    // Get related products from the same category
    const relatedResponse = await getProducts({
      category: product.category,
      limit: 4,
    })
    const relatedProducts = relatedResponse.data.filter((p) => p.id !== product.id)

    return (
      <>
        <div className="min-h-screen bg-background">
          

          <main className="container mx-auto px-4 py-8">
            <Suspense fallback={<div className="h-96 bg-muted animate-pulse rounded-lg" />}>
              <ProductDetails product={product} />
            </Suspense>

            <div className="mt-16">
              <Suspense fallback={<div className="h-64 bg-muted animate-pulse rounded-lg" />}>
                <ProductReviews productId={product.id} />
              </Suspense>
            </div>

            {relatedProducts.length > 0 && (
              <div className="mt-16">
                <Suspense fallback={<div className="h-64 bg-muted animate-pulse rounded-lg" />}>
                  <RelatedProducts products={relatedProducts} />
                </Suspense>
              </div>
            )}
          </main>

          
          
        </div>
      </>
    )
  } catch (error) {
    console.error("Failed to load product:", error)
    notFound()
  }
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  try {
  const { slug } = await params
  const { data: product } = await getProduct(slug)
    return {
      title: `${product.title} - Premium Skincare | Orbit25 Cosmetics`,
      description: `${product.description} - Premium skincare solution from Orbit25. Free shipping on orders over $50.`,
      openGraph: {
        type: "website",
        title: product.title,
        description: product.description,
        images: product.images.map((img) => ({ url: img, width: 800, height: 600, alt: product.title })),
      },
      alternates: { canonical: `/products/${product.slug}` },
      keywords: ["cosmetics", "skincare", product.title.toLowerCase(), "beauty", "premium skincare"],
    }
  } catch {
    return { title: "Product" }
  }
}

export async function generateStaticParams() {
  try {
    const { data: products } = await getProducts({ limit: 100 })
    return products.map((p) => ({ slug: p.slug }))
  } catch {
    return []
  }
}
