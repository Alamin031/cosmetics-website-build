"use client"

import { motion } from "framer-motion"
import type { Category } from "@/lib/api"

interface CategoryHeaderProps {
  category: Category | null
}

export function CategoryHeader({ category }: CategoryHeaderProps) {
  const safe = category ?? {
    id: "-",
    name: "Category",
    slug: "category",
    description: "Explore our curated selection.",
    image: "/placeholder.svg",
    productCount: 0,
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-muted via-background to-muted/50 p-8 lg:p-12"
    >
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="font-serif font-bold text-3xl lg:text-4xl text-foreground mb-4 text-balance">
            {safe.name}
          </h1>
          <p className="text-lg text-muted-foreground mb-6 text-pretty">{safe.description}</p>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>{safe.productCount} products available</span>
            <span>•</span>
            <span>Dermatologist approved</span>
          </div>
        </div>

        <div className="relative">
          <img
            src={safe.image || "/placeholder.svg"}
            alt={safe.name}
            className="w-full h-64 lg:h-80 object-cover rounded-xl shadow-lg"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl" />
        </div>
      </div>
    </motion.div>
  )
}
