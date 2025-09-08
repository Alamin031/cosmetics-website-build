"use client"

import { motion } from "framer-motion"

export function AboutStory() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center space-y-8"
        >
          <h2 className="font-serif font-bold text-3xl lg:text-4xl text-foreground text-balance">Our Story</h2>

          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p className="text-pretty">
              Founded in 2019 by a team of dermatologists and skincare enthusiasts, Orbit25 was born from a simple yet
              powerful vision: to make effective, premium skincare accessible to everyone, regardless of their skin type
              or concerns.
            </p>

            <p className="text-pretty">
              We noticed a gap in the market where many products either promised unrealistic results or were
              prohibitively expensive. Our founders set out to create a brand that would bridge this gap by combining
              cutting-edge science with affordable pricing, all while maintaining the highest quality standards.
            </p>

            <p className="text-pretty">
              Today, Orbit25 has helped over 50,000 customers achieve their skincare goals, from treating stubborn acne
              to reversing signs of aging. Every product in our collection is carefully formulated, rigorously tested,
              and backed by our commitment to your skin's health and happiness.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
