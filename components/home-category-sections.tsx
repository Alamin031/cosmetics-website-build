import Link from "next/link"
import { getCategories, getProducts } from "@/lib/api"
import { ProductGrid } from "@/components/product-grid"

export async function HomeCategorySections() {
  const categoriesResponse = await getCategories()
  const categories = categoriesResponse.data

  // Fetch 4 products per category in parallel
  const productResponses = await Promise.all(
    categories.map((cat) => getProducts({ category: cat.slug, limit: 4 }))
  )

  const productsByCategory = productResponses.map((res) => res.data)

  return (
    <section className="py-16">
      <div className="container mx-auto px-4 space-y-16">
        {categories.map((cat, idx) => {
          const products = productsByCategory[idx] || []
          if (products.length === 0) return null

          return (
            <div key={cat.id} className="category-preview">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif font-bold text-2xl text-foreground text-balance">{cat.name}</h3>
                <Link
                  href={`/category/${cat.slug}`}
                  className="text-sm font-medium text-primary hover:underline"
                >
                  See more →
                </Link>
              </div>

              <ProductGrid products={products} />
            </div>
          )
        })}
      </div>
    </section>
  )
}
