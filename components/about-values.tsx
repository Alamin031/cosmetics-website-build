"use client"

import { motion } from "framer-motion"
import { Shield, Heart, Sparkles, Users } from "lucide-react"

const values = [
  {
    icon: Shield,
    title: "Science-Backed",
    description: "Every product is formulated with clinically proven ingredients and tested for safety and efficacy.",
  },
  {
    icon: Heart,
    title: "Skin-First Approach",
    description: "We prioritize your skin's health above all else, creating gentle yet effective formulations.",
  },
  {
    icon: Sparkles,
    title: "Premium Quality",
    description: "We source the finest ingredients and maintain the highest manufacturing standards.",
  },
  {
    icon: Users,
    title: "Customer-Centric",
    description: "Your satisfaction and results are our top priority. We're here to support your skincare journey.",
  },
]

export function AboutValues() {
  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif font-bold text-3xl lg:text-4xl text-foreground mb-4 text-balance">Our Values</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            These core principles guide everything we do, from product development to customer service
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center space-y-4"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto">
                <value.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-medium text-xl text-foreground">{value.title}</h3>
              <p className="text-muted-foreground text-pretty leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
