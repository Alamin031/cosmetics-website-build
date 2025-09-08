"use client"

import { useState } from "react"
import { MessageCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { logWhatsappEvent } from "@/lib/api"

export function WhatsAppFloat() {
  const [isExpanded, setIsExpanded] = useState(false)

  const handleWhatsAppClick = async (productId?: string, productTitle?: string) => {
    try {
      // Log the WhatsApp event to CRM
      if (productId && productTitle) {
        await logWhatsappEvent(productId, productTitle)
      } else {
        await logWhatsappEvent("general", "General Inquiry")
      }

      // Construct WhatsApp message
      const message =
        productId && productTitle
          ? `Hi! I'm interested in ${productTitle}. Can you tell me more about it?`
          : "Hi! I'd like to know more about your skincare products."

      const whatsappUrl = `https://wa.me/1234567890?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, "_blank")
    } catch (error) {
      console.error("Failed to log WhatsApp event:", error)
      // Still open WhatsApp even if logging fails
      const message = "Hi! I'd like to know more about your skincare products."
      const whatsappUrl = `https://wa.me/1234567890?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, "_blank")
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isExpanded && (
        <div className="mb-4 bg-card border border-border rounded-2xl p-4 shadow-lg max-w-xs">
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-medium text-sm text-foreground">Need Help?</h3>
            <Button variant="ghost" size="sm" onClick={() => setIsExpanded(false)} className="h-6 w-6 p-0">
              <X className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mb-3">
            Chat with our skincare experts for personalized recommendations!
          </p>
          <Button
            onClick={() => handleWhatsAppClick()}
            className="w-full bg-green-500 hover:bg-green-600 text-white text-xs py-2"
          >
            Start Chat
          </Button>
        </div>
      )}

      <Button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
    </div>
  )
}
