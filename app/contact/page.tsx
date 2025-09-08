import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { ContactHero } from "@/components/contact-hero"
import { ContactForm } from "@/components/contact-form"
import { ContactInfo } from "@/components/contact-info"
import { SEOHead } from "@/components/seo-head"

export default function ContactPage() {
  return (
    <>
      <SEOHead
        title="Contact Us - Orbit25 Cosmetics | Get in Touch"
        description="Have questions about our skincare products? Contact our expert team for personalized advice and support. We're here to help with your skincare journey."
        keywords={["contact orbit25", "skincare support", "customer service", "skincare questions", "product help"]}
        openGraph={{
          title: "Contact Orbit25 Cosmetics - Expert Skincare Support",
          description: "Get personalized skincare advice from our expert team",
          images: [
            {
              url: "/contact-hero.jpg",
              width: 1200,
              height: 630,
              alt: "Contact Orbit25",
            },
          ],
        }}
      />

      <div className="min-h-screen bg-background">
        <Navbar />

        <main>
          <ContactHero />

          <div className="container mx-auto px-4 py-16">
            <div className="grid lg:grid-cols-2 gap-12">
              <ContactForm />
              <ContactInfo />
            </div>
          </div>
        </main>

        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  )
}
