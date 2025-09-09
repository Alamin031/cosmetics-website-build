import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CategoryHeader } from "@/components/category-header"
import { ProductGrid } from "@/components/product-grid"
import { ProductFilters } from "@/components/product-filters"
import { getCategory, getProducts } from "@/lib/api"

interface CategoryPageProps {
  params: Promise<{
    slug: string
  }>
  searchParams: Promise<{
    sort?: string
    minPrice?: string
    maxPrice?: string
    page?: string
  }>
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  try {
    const { slug } = await params
    const sp = await searchParams
    const [categoryResponse, productsResponse] = await Promise.all([
      getCategory(slug),
      getProducts({
        category: slug,
        page: sp.page ? Number.parseInt(sp.page) : 1,
      }),
    ])

  const category = categoryResponse.data ?? null
    const products = productsResponse.data

    return (
      <>
        <div className="min-h-screen bg-background">
          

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

          
          
        </div>
      </>
    )
  } catch (error) {
    console.error("Failed to load category:", error)
    notFound()
  }
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  try {
  const { slug } = await params
  const categoryResponse = await getCategory(slug)
    const category = categoryResponse.data
    return {
      title: `${category.name} - Orbit25 Cosmetics`,
      description: `Shop our ${category.name.toLowerCase()} collection. ${category.description}`,
      openGraph: {
        title: `${category.name} Products`,
        description: category.description,
        images: [{ url: category.image, width: 1200, height: 630, alt: category.name }],
      },
  alternates: { canonical: `/category/${category.slug}` },
      keywords: ["cosmetics", "skincare", category.name.toLowerCase()],
    }
  } catch {
    return { title: "Category" }
  }
}
