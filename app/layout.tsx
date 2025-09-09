import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Source_Sans_3 } from "next/font/google"
import { GeistMono } from "geist/font/mono"
// import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Suspense } from "react"
import { LayoutWrapper } from "@/components/layout-wrapper"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Orbit25 Cosmetics - Premium Skincare Solutions",
    template: "%s | Orbit25 Cosmetics",
  },
  description:
    "Discover premium skincare solutions for acne, dark spots, melasma, whitening, and anti-aging. Shop our curated collection of effective cosmetics.",
  generator: "v0.app",
  keywords: ["cosmetics", "skincare", "acne treatment", "dark spots", "melasma", "whitening", "anti-aging"],
  authors: [{ name: "Orbit25 Cosmetics" }],
  creator: "Orbit25 Cosmetics",
  publisher: "Orbit25 Cosmetics",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://orbit25.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://orbit25.com",
    siteName: "Orbit25 Cosmetics",
    title: "Orbit25 Cosmetics - Premium Skincare Solutions",
    description: "Transform your skin with our premium cosmetics collection",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Orbit25 Cosmetics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@orbit25cosmetics",
    creator: "@orbit25cosmetics",
    title: "Orbit25 Cosmetics - Premium Skincare Solutions",
    description: "Transform your skin with our premium cosmetics collection",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${sourceSans.variable} ${playfair.variable} ${GeistMono.variable} antialiased`}>
        <LayoutWrapper>
          <Suspense fallback={null}>{children}</Suspense>
        </LayoutWrapper>
        {/* <Analytics /> */}
      </body>
    </html>
  )
}
