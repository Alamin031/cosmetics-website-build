import { ContactHero } from "@/components/contact-hero"
import { ContactForm } from "@/components/contact-form"
import { ContactInfo } from "@/components/contact-info"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us - Orbit25 Cosmetics | Get in Touch",
  description:
    "Have questions about our skincare products? Contact our expert team for personalized advice and support. We're here to help with your skincare journey.",
  openGraph: {
    title: "Contact Orbit25 Cosmetics - Expert Skincare Support",
    description: "Get personalized skincare advice from our expert team",
    images: [{ url: "/contact-hero.jpg", width: 1200, height: 630, alt: "Contact Orbit25" }],
    type: "website",
  },
  keywords: [
    "contact orbit25",
    "skincare support",
    "customer service",
    "skincare questions",
    "product help",
  ],
}

export default function ContactPage() {
  return (
    <>
      <div className="min-h-screen bg-background">
        

        <main>
          <ContactHero />

          <div className="container mx-auto px-4 py-16">
            <div className="grid lg:grid-cols-2 gap-12">
              <ContactForm />
              <ContactInfo />
            </div>
          </div>
        </main>

        
        
      </div>
    </>
  )
}
