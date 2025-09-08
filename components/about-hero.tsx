"use client"

import { motion } from "framer-motion"

export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-muted via-background to-muted/50 py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="font-serif font-bold text-4xl lg:text-6xl text-foreground leading-tight text-balance">
              Transforming Skin, Transforming Lives
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              At Orbit25, we believe everyone deserves to feel confident in their skin. Our mission is to provide
              premium, science-backed skincare solutions that deliver real results for real people.
            </p>
            <div className="flex items-center space-x-8 text-sm text-muted-foreground">
              <div className="text-center">
                <div className="font-bold text-2xl text-primary">50K+</div>
                <div>Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-2xl text-primary">5+</div>
                <div>Years Experience</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-2xl text-primary">100+</div>
                <div>Products</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <img
              src="/about-hero-team.jpg"
              alt="Orbit25 Team"
              className="w-full h-96 lg:h-[500px] object-cover rounded-2xl shadow-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
