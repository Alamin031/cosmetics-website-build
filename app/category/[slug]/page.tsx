import { Suspense } from "react"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { CategoryHeader } from "@/components/category-header"
import { ProductGrid } from "@/components/product-grid"
import { ProductFilters } from "@/components/product-filters"
import { SEOHead } from "@/components/seo-head"
import { getCategory, getProducts } from "@/lib/api"

interface CategoryPageProps {
  params: {
    slug: string
  }
  searchParams: {
    sort?: string
    minPrice?: string
    maxPrice?: string
    page?: string
  }
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  try {
    const [categoryResponse, productsResponse] = await Promise.all([
      getCategory(params.slug),
      getProducts({
        category: params.slug,
        page: searchParams.page ? Number.parseInt(searchParams.page) : 1,
      }),
    ])

    const category = categoryResponse.data
    const products = productsResponse.data

    return (
      <>
        <SEOHead
          title={`${category.name} - Orbit25 Cosmetics`}
          description={`Shop our ${category.name.toLowerCase()} collection. ${category.description}`}
          keywords={["cosmetics", "skincare", category.name.toLowerCase()]}
          openGraph={{
            title: `${category.name} Products`,
            description: category.description,
            images: [
              {
                url: category.image,
                width: 1200,
                height: 630,
                alt: category.name,
              },
            ],
          }}
        />

        <div className="min-h-screen bg-background">
          <Navbar />

          <main className="container mx-auto px-4 py-8">
            <CategoryHeader category={category} />

            <div className="grid lg:grid-cols-4 gap-8 mt-8">
              {/* Filters Sidebar */}
              <div className="lg:col-span-1">
                <Suspense fallback={<div className="h-64 bg-muted animate-pulse rounded-lg" />}>
                  <ProductFilters />
                </Suspense>
              </div>

              {/* Products Grid */}
              <div className="lg:col-span-3">
                <Suspense fallback={<div className="h-96 bg-muted animate-pulse rounded-lg" />}>
                  <ProductGrid products={products} />
                </Suspense>
              </div>
            </div>
          </main>

          <Footer />
          <WhatsAppFloat />
        </div>
      </>
    )
  } catch (error) {
    console.error("Failed to load category:", error)
    notFound()
  }
}
