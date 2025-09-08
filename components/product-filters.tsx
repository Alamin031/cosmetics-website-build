"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function ProductFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [priceRange, setPriceRange] = useState([
    Number.parseInt(searchParams.get("minPrice") || "0"),
    Number.parseInt(searchParams.get("maxPrice") || "200"),
  ])
  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "popularity")

  const applyFilters = () => {
    const params = new URLSearchParams(searchParams.toString())

    params.set("minPrice", priceRange[0].toString())
    params.set("maxPrice", priceRange[1].toString())
    params.set("sort", sortBy)
    params.delete("page") // Reset to first page when filtering

    router.push(`?${params.toString()}`)
  }

  const clearFilters = () => {
    setPriceRange([0, 200])
    setSortBy("popularity")
    router.push(window.location.pathname)
  }

  return (
    <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
      <h3 className="font-medium text-foreground mb-6">Filter Products</h3>

      <div className="space-y-6">
        {/* Sort By */}
        <div>
          <Label className="text-sm font-medium text-foreground mb-3 block">Sort By</Label>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popularity">Most Popular</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Price Range */}
        <div>
          <Label className="text-sm font-medium text-foreground mb-3 block">
            Price Range: ${priceRange[0]} - ${priceRange[1]}
          </Label>
          <Slider value={priceRange} onValueChange={setPriceRange} max={200} min={0} step={5} className="mb-4" />
        </div>

        {/* Apply/Clear Buttons */}
        <div className="space-y-3">
          <Button onClick={applyFilters} className="w-full">
            Apply Filters
          </Button>
          <Button onClick={clearFilters} variant="outline" className="w-full bg-transparent">
            Clear All
          </Button>
        </div>
      </div>
    </div>
  )
}
