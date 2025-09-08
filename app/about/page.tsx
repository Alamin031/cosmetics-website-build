import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { AboutHero } from "@/components/about-hero"
import { AboutStory } from "@/components/about-story"
import { AboutTeam } from "@/components/about-team"
import { AboutValues } from "@/components/about-values"
import { SEOHead } from "@/components/seo-head"

export default function AboutPage() {
  return (
    <>
      <SEOHead
        title="About Us - Orbit25 Cosmetics | Our Story & Mission"
        description="Learn about Orbit25's mission to provide premium skincare solutions. Discover our story, values, and commitment to helping you achieve healthier skin."
        keywords={["about orbit25", "skincare company", "cosmetics brand", "skincare mission", "beauty brand story"]}
        openGraph={{
          title: "About Orbit25 Cosmetics - Our Story & Mission",
          description: "Premium skincare solutions backed by science and dermatologist expertise",
          images: [
            {
              url: "/about-hero-team.jpg",
              width: 1200,
              height: 630,
              alt: "Orbit25 Team",
            },
          ],
        }}
      />

      <div className="min-h-screen bg-background">
        <Navbar />

        <main>
          <AboutHero />
          <AboutStory />
          <AboutValues />
          <AboutTeam />
        </main>

        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  )
}
