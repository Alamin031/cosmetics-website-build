"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface FloatingElementProps {
  children: ReactNode
  duration?: number
  delay?: number
  amplitude?: number
  className?: string
}

export function FloatingElement({
  children,
  duration = 4,
  delay = 0,
  amplitude = 10,
  className,
}: FloatingElementProps) {
  return (
    <motion.div
      className={className}
      animate={{
        y: [-amplitude, amplitude, -amplitude],
      }}
      transition={{
        duration,
        delay,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  )
}

interface PulsingElementProps {
  children: ReactNode
  duration?: number
  delay?: number
  scale?: number
  className?: string
}

export function PulsingElement({ children, duration = 2, delay = 0, scale = 1.05, className }: PulsingElementProps) {
  return (
    <motion.div
      className={className}
      animate={{
        scale: [1, scale, 1],
      }}
      transition={{
        duration,
        delay,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  )
}
