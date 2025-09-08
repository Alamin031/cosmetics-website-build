"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { getHeroBanner } from "@/lib/api"

interface HeroBanner {
  title: string
  subtitle: string
  image: string
  ctaText: string
  ctaLink: string
}

export function HeroSection() {
  const [banner, setBanner] = useState<HeroBanner | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchBanner() {
      try {
        const response = await getHeroBanner()
        setBanner(response.data)
      } catch (error) {
        console.warn("Using fallback hero content")
      } finally {
        setLoading(false)
      }
    }

    fetchBanner()
  }, [])

  if (loading) {
    return (
      <section className="relative overflow-hidden bg-gradient-to-br from-muted via-background to-muted/50">
        <div className="container mx-auto px-4 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="h-16 bg-muted animate-pulse rounded-lg" />
              <div className="h-6 bg-muted animate-pulse rounded w-3/4" />
              <div className="flex gap-4">
                <div className="h-12 w-32 bg-muted animate-pulse rounded-xl" />
                <div className="h-12 w-32 bg-muted animate-pulse rounded-xl" />
              </div>
            </div>
            <div className="h-96 lg:h-[500px] bg-muted animate-pulse rounded-2xl" />
          </div>
        </div>
      </section>
    )
  }

  const displayBanner = banner || {
    title: "Transform Your Skin",
    subtitle: "Discover premium skincare solutions for acne, dark spots, melasma, and anti-aging",
    image: "/elegant-cosmetics-hero-with-skincare-products.jpg",
    ctaText: "Shop Now",
    ctaLink: "/category/featured",
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-muted via-background to-muted/50">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="font-serif font-bold text-4xl lg:text-6xl text-foreground leading-tight text-balance">
              {displayBanner.title}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty max-w-lg">
              {displayBanner.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-xl"
                asChild
              >
                <a href={displayBanner.ctaLink}>{displayBanner.ctaText}</a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 rounded-xl bg-transparent"
                asChild
              >
                <a href="/about">Learn More</a>
              </Button>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={displayBanner.image || "/placeholder.svg"}
                alt="Premium Skincare Products"
                className="w-full h-96 lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
              className="absolute -top-4 -right-4 bg-secondary text-secondary-foreground px-4 py-2 rounded-full text-sm font-medium shadow-lg"
            >
              ✨ Premium Quality
            </motion.div>

            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
              className="absolute -bottom-4 -left-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium shadow-lg"
            >
              🌟 Dermatologist Approved
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
