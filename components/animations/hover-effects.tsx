"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface HoverLiftProps {
  children: ReactNode
  lift?: number
  duration?: number
  className?: string
}

export function HoverLift({ children, lift = 5, duration = 0.2, className }: HoverLiftProps) {
  return (
    <motion.div
      className={className}
      whileHover={{
        y: -lift,
        transition: { duration, ease: "easeOut" },
      }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.div>
  )
}

interface HoverScaleProps {
  children: ReactNode
  scale?: number
  duration?: number
  className?: string
}

export function HoverScale({ children, scale = 1.05, duration = 0.2, className }: HoverScaleProps) {
  return (
    <motion.div
      className={className}
      whileHover={{
        scale,
        transition: { duration, ease: "easeOut" },
      }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.div>
  )
}

interface HoverGlowProps {
  children: ReactNode
  glowColor?: string
  className?: string
}

export function HoverGlow({ children, glowColor = "rgba(245, 178, 214, 0.3)", className }: HoverGlowProps) {
  return (
    <motion.div
      className={className}
      whileHover={{
        boxShadow: `0 0 20px ${glowColor}`,
        transition: { duration: 0.3 },
      }}
    >
      {children}
    </motion.div>
  )
}
