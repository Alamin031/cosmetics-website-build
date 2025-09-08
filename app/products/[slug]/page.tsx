import { Suspense } from "react"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { ProductDetails } from "@/components/product-details"
import { ProductReviews } from "@/components/product-reviews"
import { RelatedProducts } from "@/components/related-products"
import { ProductSEO } from "@/components/seo-head"
import { getProduct, getProducts } from "@/lib/api"

interface ProductPageProps {
  params: {
    slug: string
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  try {
    const productResponse = await getProduct(params.slug)
    const product = productResponse.data

    // Get related products from the same category
    const relatedResponse = await getProducts({
      category: product.category,
      limit: 4,
    })
    const relatedProducts = relatedResponse.data.filter((p) => p.id !== product.id)

    return (
      <>
        <ProductSEO product={product} />

        <div className="min-h-screen bg-background">
          <Navbar />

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

          <Footer />
          <WhatsAppFloat />
        </div>
      </>
    )
  } catch (error) {
    console.error("Failed to load product:", error)
    notFound()
  }
}
