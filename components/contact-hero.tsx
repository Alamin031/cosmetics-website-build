"use client"

"use client"

import { motion } from "framer-motion"

export function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-muted via-background to-muted/50 py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="font-serif font-bold text-4xl lg:text-6xl text-foreground mb-6 text-balance">Get in Touch</h1>
          <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed text-pretty">
            Have questions about our products or need personalized skincare advice? Our expert team is here to help you
            on your journey to healthier, more radiant skin.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
