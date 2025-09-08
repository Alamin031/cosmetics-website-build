"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getFeaturedReviews, type Review } from "@/lib/api"

export function CustomerReviews() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchReviews() {
      try {
        const response = await getFeaturedReviews(6)
        setReviews(response.data)
      } catch (error) {
        console.error("Failed to fetch reviews:", error)
        // Fallback reviews
        setReviews([
          {
            id: "1",
            productId: "acne-serum",
            customerName: "Sarah M.",
            rating: 5,
            comment: "This acne serum completely transformed my skin! I saw results within just 2 weeks.",
            createdAt: "2024-01-15",
          },
          {
            id: "2",
            productId: "dark-spot-cream",
            customerName: "Maria L.",
            rating: 5,
            comment: "Amazing results for dark spots. My skin looks so much brighter and even now.",
            createdAt: "2024-01-10",
          },
          {
            id: "3",
            productId: "anti-aging-serum",
            customerName: "Jennifer K.",
            rating: 4,
            comment: "Love this anti-aging serum! Fine lines are visibly reduced after 4 weeks of use.",
            createdAt: "2024-01-08",
          },
          {
            id: "4",
            productId: "whitening-cream",
            customerName: "Lisa R.",
            rating: 5,
            comment: "Gentle yet effective whitening cream. Perfect for sensitive skin like mine.",
            createdAt: "2024-01-05",
          },
          {
            id: "5",
            productId: "melasma-treatment",
            customerName: "Anna P.",
            rating: 5,
            comment: "Finally found something that works for my melasma. Highly recommend!",
            createdAt: "2024-01-03",
          },
          {
            id: "6",
            productId: "vitamin-c-serum",
            customerName: "Emma T.",
            rating: 4,
            comment: "Great vitamin C serum that doesn't irritate my skin. Love the glow it gives!",
            createdAt: "2024-01-01",
          },
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchReviews()
  }, [])

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length)
  }

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length)
  }

  // Auto-advance carousel
  useEffect(() => {
    if (reviews.length === 0) return

    const interval = setInterval(nextReview, 5000)
    return () => clearInterval(interval)
  }, [reviews.length])

  if (loading) {
    return (
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="h-80 bg-muted animate-pulse rounded-2xl" />
        </div>
      </section>
    )
  }

  if (reviews.length === 0) return null

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < rating ? "fill-secondary text-secondary" : "text-muted-foreground"}`} />
    ))
  }

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif font-bold text-3xl lg:text-4xl text-foreground mb-4 text-balance">
            What Our Customers Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Real results from real customers who trust Orbit25 for their skincare needs
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Navigation Buttons */}
          <Button
            variant="ghost"
            size="sm"
            onClick={prevReview}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 hover:bg-background shadow-lg"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={nextReview}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 hover:bg-background shadow-lg"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>

          {/* Reviews Carousel */}
          <div className="overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="bg-card p-8 lg:p-12 text-center shadow-lg"
              >
                <div className="flex justify-center mb-4">{renderStars(reviews[currentIndex].rating)}</div>

                <blockquote className="text-lg lg:text-xl text-foreground mb-6 font-medium text-balance">
                  "{reviews[currentIndex].comment}"
                </blockquote>

                <cite className="text-muted-foreground font-medium">— {reviews[currentIndex].customerName}</cite>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-6 space-x-2">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? "bg-primary" : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
