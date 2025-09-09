import type { Metadata } from "next"
import { Suspense } from "react"
import { getProducts } from "@/lib/api"
import ProductGridClient from "@/components/product-grid-client"

export const metadata: Metadata = {
  title: "All Products | Orbit25 Cosmetics",
  description: "Browse our full catalog of premium skincare products.",
}

export default async function ProductsPage() {
  const { data: products } = await getProducts({ limit: 48 })
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1 className="font-serif font-bold text-3xl lg:text-4xl text-foreground text-balance">All Products</h1>
          <p className="text-muted-foreground">Discover solutions for acne, dark spots, melasma, anti-aging, and more</p>
        </div>
        <Suspense fallback={<div className="h-96 bg-muted animate-pulse rounded-lg" />}>
          <ProductGridClient products={products} />
        </Suspense>
      </main>
    </div>
  )
}
