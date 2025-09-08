import { Suspense } from "react"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { FeaturedCategories } from "@/components/featured-categories"
import { CustomerReviews } from "@/components/customer-reviews"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { SEOHead } from "@/components/seo-head"

export default function HomePage() {
  return (
    <>
      <SEOHead
        title="Orbit25 Cosmetics - Premium Skincare Solutions"
        description="Discover premium skincare solutions for acne, dark spots, melasma, whitening, and anti-aging. Shop our curated collection of effective cosmetics."
        keywords={["cosmetics", "skincare", "acne treatment", "dark spots", "melasma", "whitening", "anti-aging"]}
        openGraph={{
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
        }}
      />

      <div className="min-h-screen bg-background">
        <Navbar />

        <main>
          <Suspense fallback={<div className="h-96 bg-muted animate-pulse" />}>
            <HeroSection />
          </Suspense>

          <Suspense fallback={<div className="h-64 bg-muted animate-pulse" />}>
            <FeaturedCategories />
          </Suspense>

          <Suspense fallback={<div className="h-80 bg-muted animate-pulse" />}>
            <CustomerReviews />
          </Suspense>
        </main>

        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  )
}
