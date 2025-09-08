"use client"

"use client"

import { ProductGrid } from "@/components/product-grid"
import type { Product } from "@/lib/api"

interface ProductGridClientProps {
  products: Product[]
}

export default function ProductGridClient({ products }: ProductGridClientProps) {
  return <ProductGrid products={products} />
}
