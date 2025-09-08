"use client"

import { motion } from "framer-motion"
import type { Category } from "@/lib/api"

interface CategoryHeaderProps {
  category: Category
}

export function CategoryHeader({ category }: CategoryHeaderProps) {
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
            {category.name}
          </h1>
          <p className="text-lg text-muted-foreground mb-6 text-pretty">{category.description}</p>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>{category.productCount} products available</span>
            <span>•</span>
            <span>Dermatologist approved</span>
          </div>
        </div>

        <div className="relative">
          <img
            src={category.image || "/placeholder.svg"}
            alt={category.name}
            className="w-full h-64 lg:h-80 object-cover rounded-xl shadow-lg"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl" />
        </div>
      </div>
    </motion.div>
  )
}
