"use client"

import { motion } from "framer-motion"

export function BlogHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-muted via-background to-muted/50 py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="font-serif font-bold text-4xl lg:text-6xl text-foreground mb-6 text-balance">
            Skincare Insights & Expert Tips
          </h1>
          <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed text-pretty">
            Discover the latest in skincare science, product reviews, and expert advice from our dermatology team. Your
            journey to healthier skin starts here.
          </p>
        </motion.div>

        {/* Decorative Elements */}
        <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
          className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl"
        />
        <motion.div
          animate={{ y: [10, -10, 10] }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
          className="absolute bottom-20 right-10 w-32 h-32 bg-secondary/10 rounded-full blur-xl"
        />
      </div>
    </section>
  )
}
