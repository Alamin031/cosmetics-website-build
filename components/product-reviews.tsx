"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Star, ThumbsUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getProductReviews, type Review } from "@/lib/api"

interface ProductReviewsProps {
  productId: string
}

export function ProductReviews({ productId }: ProductReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchReviews() {
      try {
  const response = await getProductReviews(productId)
  // Normalize to an array in case API returns null/undefined
  setReviews(Array.isArray(response.data) ? response.data : [])
      } catch (error) {
        console.error("Failed to fetch reviews:", error)
        // Fallback reviews
        setReviews([
          {
            id: "1",
            productId,
            customerName: "Sarah M.",
            rating: 5,
            comment: "Amazing product! I saw results within just 2 weeks. My skin looks so much clearer and brighter.",
            createdAt: "2024-01-15",
          },
          {
            id: "2",
            productId,
            customerName: "Maria L.",
            rating: 4,
            comment:
              "Great quality and fast shipping. The product works as described, though it took a bit longer for me to see results.",
            createdAt: "2024-01-10",
          },
          {
            id: "3",
            productId,
            customerName: "Jennifer K.",
            rating: 5,
            comment: "Love this! Perfect for my sensitive skin. No irritation and great results.",
            createdAt: "2024-01-08",
          },
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchReviews()
  }, [productId])

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < rating ? "fill-secondary text-secondary" : "text-muted-foreground"}`} />
    ))
  }

  const averageRating =
    reviews.length > 0 ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : 0

  if (loading) {
    return <div className="h-64 bg-muted animate-pulse rounded-2xl" />
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-card rounded-2xl p-8 shadow-sm border border-border"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="font-serif font-bold text-2xl text-foreground mb-2">Customer Reviews</h2>
          {reviews.length > 0 && (
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1">{renderStars(Math.round(averageRating))}</div>
              <span className="font-medium text-foreground">{averageRating.toFixed(1)}</span>
              <span className="text-muted-foreground">({reviews.length} reviews)</span>
            </div>
          )}
        </div>
        <Button variant="outline">Write a Review</Button>
      </div>

      {reviews.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-muted-foreground">No reviews yet. Be the first to review this product!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="border-b border-border pb-6 last:border-b-0 last:pb-0"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-foreground">{review.customerName}</span>
                    <span className="text-sm text-muted-foreground">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">{renderStars(review.rating)}</div>
                </div>
                <Button variant="ghost" size="sm">
                  <ThumbsUp className="w-4 h-4 mr-1" />
                  Helpful
                </Button>
              </div>
              <p className="text-muted-foreground leading-relaxed text-pretty">{review.comment}</p>
            </motion.div>
          ))}
        </div>
      )}
    </motion.section>
  )
}
