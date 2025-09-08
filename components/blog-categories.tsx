"use client"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"

const categories = [
  { name: "All Posts", slug: "" },
  { name: "Acne Care", slug: "acne-care" },
  { name: "Anti-Aging", slug: "anti-aging" },
  { name: "Skincare Routine", slug: "skincare-routine" },
  { name: "Product Reviews", slug: "product-reviews" },
  { name: "Ingredients Guide", slug: "ingredients" },
  { name: "Skin Conditions", slug: "skin-conditions" },
]

export function BlogCategories() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentCategory = searchParams.get("category") || ""

  const handleCategoryClick = (slug: string) => {
    const params = new URLSearchParams(searchParams.toString())

    if (slug) {
      params.set("category", slug)
    } else {
      params.delete("category")
    }
    params.delete("page") // Reset to first page when filtering

    const query = params.toString()
    router.push(`/blog${query ? `?${query}` : ""}`)
  }

  return (
    <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
      <h3 className="font-medium text-foreground mb-4">Categories</h3>

      <div className="space-y-2">
        {categories.map((category) => (
          <Button
            key={category.slug}
            variant={currentCategory === category.slug ? "default" : "ghost"}
            className="w-full justify-start text-left"
            onClick={() => handleCategoryClick(category.slug)}
          >
            {category.name}
          </Button>
        ))}
      </div>

      {/* Popular Tags */}
      <div className="mt-8">
        <h3 className="font-medium text-foreground mb-4">Popular Tags</h3>
        <div className="flex flex-wrap gap-2">
          {["skincare", "acne", "routine", "ingredients", "tips", "reviews"].map((tag) => (
            <Button key={tag} variant="outline" size="sm" className="text-xs bg-transparent">
              #{tag}
            </Button>
          ))}
        </div>
      </div>

      {/* Newsletter Signup */}
      <div className="mt-8 p-4 bg-muted/50 rounded-xl">
        <h3 className="font-medium text-foreground mb-2">Stay Updated</h3>
        <p className="text-sm text-muted-foreground mb-3">Get the latest skincare tips delivered to your inbox.</p>
        <Button size="sm" className="w-full">
          Subscribe
        </Button>
      </div>
    </div>
  )
}
