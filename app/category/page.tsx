import type { Metadata } from "next"
import { Suspense } from "react"
import { FeaturedCategories } from "@/components/featured-categories"

export const metadata: Metadata = {
  title: "Shop by Category | Orbit25 Cosmetics",
  description: "Browse all skincare categories to find the right products for your needs.",
}

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-8">
            <h1 className="font-serif font-bold text-3xl lg:text-4xl text-foreground text-balance">
              All Categories
            </h1>
            <p className="text-muted-foreground">Explore treatments by concern and routine</p>
          </div>
        </div>
        <Suspense fallback={<div className="h-64 bg-muted animate-pulse" />}>
          <FeaturedCategories />
        </Suspense>
      </main>
    </div>
  )
}
