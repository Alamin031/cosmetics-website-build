import type { Metadata } from "next"
import { Suspense } from "react"
import { HeroSection } from "@/components/hero-section"
import { FeaturedCategories } from "@/components/featured-categories"
import HomeCategorySections from "@/components/home-category-sections"
import { CustomerReviews } from "@/components/customer-reviews"
import HomeFeaturedProducts from "@/components/home-featured-products"

export const metadata: Metadata = {
  title: "Orbit25 Cosmetics - Premium Skincare Solutions",
  description:
    "Discover premium skincare solutions for acne, dark spots, melasma, whitening, and anti-aging. Shop our curated collection of effective cosmetics.",
  openGraph: {
    title: "Orbit25 Cosmetics - Premium Skincare Solutions",
    description: "Transform your skin with our premium cosmetics collection",
    images: [
      {
        url: "/placeholder-9ffkk.png",
        width: 1200,
        height: 630,
        alt: "Orbit25 Cosmetics Hero",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@orbit25cosmetics",
    creator: "@orbit25cosmetics",
    images: ["/placeholder-9ffkk.png"],
  },
  keywords: [
    "cosmetics",
    "skincare",
    "acne treatment",
    "dark spots",
    "melasma",
    "whitening",
    "anti-aging",
  ],
}

export default function HomePage() {
  return (
    <>
      <Suspense fallback={<div className="h-96 bg-muted animate-pulse" />}>
        <HeroSection />
      </Suspense>

      <Suspense fallback={<div className="h-64 bg-muted animate-pulse" />}>
        <FeaturedCategories />
      </Suspense>

      <Suspense fallback={<div className="h-64 bg-muted animate-pulse" />}>
        <HomeFeaturedProducts />
      </Suspense>

      <Suspense fallback={<div className="h-80 bg-muted animate-pulse" />}>
        <HomeCategorySections />
      </Suspense>

      <Suspense fallback={<div className="h-80 bg-muted animate-pulse" />}>
        <CustomerReviews />
      </Suspense>
    </>
  )
}
