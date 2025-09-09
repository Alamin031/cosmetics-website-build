import { getProducts } from "@/lib/api"
import ProductGridClient from "@/components/product-grid-client"

export default async function HomeFeaturedProducts() {
  const { data: products } = await getProducts({ featured: true, limit: 8 })

  if (!products || products.length === 0) return null

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="mb-8 text-center">
          <h2 className="font-serif font-bold text-3xl lg:text-4xl text-foreground mb-2 text-balance">
            Featured Products
          </h2>
          <p className="text-muted-foreground">Hand-picked favorites our customers love</p>
        </div>

        <ProductGridClient products={products} />
      </div>
    </section>
  )
}
