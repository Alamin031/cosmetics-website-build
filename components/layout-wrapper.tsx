"use client"

import type { ReactNode } from "react"
import { PageTransition } from "@/components/animations/page-transition"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { ErrorBoundary } from "@/components/error-boundary"
import { Toaster } from "@/components/ui/toaster"
import { CartDrawer } from "@/components/cart-drawer"

interface LayoutWrapperProps {
  children: ReactNode
}

export function LayoutWrapper({ children }: LayoutWrapperProps) {
  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1 pt-16 md:pt-20">
          <PageTransition>{children}</PageTransition>
        </main>

        <Footer />

  <WhatsAppFloat />
  {/* Temporarily disabled Toaster while debugging invalid hook call */}
  {/* <Toaster /> */}
  <CartDrawer />
      </div>
    </ErrorBoundary>
  )
}
