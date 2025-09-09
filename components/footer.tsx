"use client"

import Link from "next/link"
import { MessageCircle, Instagram, Facebook, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-serif font-bold text-sm">O</span>
              </div>
              <span className="font-serif font-bold text-xl text-foreground">Orbit25</span>
            </div>
            <p className="text-sm text-muted-foreground text-pretty">
              Premium skincare solutions for acne, dark spots, melasma, whitening, and anti-aging. Transform your skin
              with our dermatologist-approved products.
            </p>
            <div className="flex space-x-3">
              <Button variant="ghost" size="sm" asChild>
                <a href="https://instagram.com/orbit25" target="_blank" rel="noopener noreferrer">
                  <Instagram className="w-4 h-4" />
                </a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="https://facebook.com/orbit25" target="_blank" rel="noopener noreferrer">
                  <Facebook className="w-4 h-4" />
                </a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="https://twitter.com/orbit25" target="_blank" rel="noopener noreferrer">
                  <Twitter className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>

          {/* Shop */}
          <div className="space-y-4">
            <h3 className="font-medium text-foreground">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/category/acne" className="text-muted-foreground hover:text-primary transition-colors">
                  Acne Treatment
                </Link>
              </li>
              <li>
                <Link
                  href="/category/dark-spots"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Dark Spot Correction
                </Link>
              </li>
              <li>
                <Link href="/category/melasma" className="text-muted-foreground hover:text-primary transition-colors">
                  Melasma Care
                </Link>
              </li>
              <li>
                <Link href="/category/whitening" className="text-muted-foreground hover:text-primary transition-colors">
                  Skin Whitening
                </Link>
              </li>
              <li>
                <Link
                  href="/category/anti-aging"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Anti-Aging
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-medium text-foreground">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
              {/* <li>
                <Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors">
                  Blog
                </Link>
              </li> */}
              <li>
                <Link href="/shipping" className="text-muted-foreground hover:text-primary transition-colors">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-muted-foreground hover:text-primary transition-colors">
                  Returns
                </Link>
              </li>
              <li>
                <Link href="/project-document" className="text-muted-foreground hover:text-primary transition-colors">
                  Project Document
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-medium text-foreground">Get in Touch</h3>
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Have questions about our products? Our skincare experts are here to help!
              </p>
              <Button className="w-full bg-green-500 hover:bg-green-600 text-white" asChild>
                <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">© {currentYear} Orbit25 Cosmetics. All rights reserved.</p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </Link>
            <Button size="sm" variant="secondary" asChild>
              <Link href="/project-document">Project Document</Link>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}
