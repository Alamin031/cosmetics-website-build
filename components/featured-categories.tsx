"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { getCategories, type Category } from "@/lib/api"

export function FeaturedCategories() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchCategories() {
      try {
        const response = await getCategories()
        setCategories(response.data)
      } catch (error) {
        console.error("Failed to fetch categories:", error)
        // Fallback categories
        setCategories([
          {
            id: "1",
            name: "Acne Treatment",
            slug: "acne",
            description: "Clear skin solutions for acne-prone skin",
            image: "/placeholder-tqj1o.png",
            productCount: 24,
          },
          {
            id: "2",
            name: "Dark Spot Correction",
            slug: "dark-spots",
            description: "Brighten and even your skin tone",
            image: "/placeholder-fs0dy.png",
            productCount: 18,
          },
          {
            id: "3",
            name: "Melasma Care",
            slug: "melasma",
            description: "Specialized treatment for melasma",
            image: "/placeholder-adrl1.png",
            productCount: 12,
          },
          {
            id: "4",
            name: "Skin Whitening",
            slug: "whitening",
            description: "Safe and effective whitening solutions",
            image: "/placeholder-nhjku.png",
            productCount: 20,
          },
          {
            id: "5",
            name: "Anti-Aging",
            slug: "anti-aging",
            description: "Turn back time with our anti-aging range",
            image: "/placeholder-266wm.png",
            productCount: 32,
          },
          {
            id: "6",
            name: "Sensitive Skin",
            slug: "sensitive",
            description: "Gentle care for sensitive skin types",
            image: "/placeholder-s9ro3.png",
            productCount: 16,
          },
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  if (loading) {
    return (
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-64 bg-muted animate-pulse rounded-2xl" />
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif font-bold text-3xl lg:text-4xl text-foreground mb-4 text-balance">
            Shop by Skin Concern
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Find the perfect solution for your unique skin needs with our specialized categories
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link href={`/category/${category.slug}`}>
                <div className="group relative overflow-hidden rounded-2xl bg-card shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="font-serif font-bold text-xl mb-2 text-balance">{category.name}</h3>
                    <p className="text-sm text-white/90 mb-3 text-pretty">{category.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-white/80">{category.productCount} products</span>
                      <span className="text-sm font-medium group-hover:translate-x-1 transition-transform">
                        Shop Now →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
