"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ShoppingCart, Heart, Share2, MessageCircle, Star, Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { logWhatsappEvent, type Product } from "@/lib/api"
import { useCartStore } from "@/lib/stores/cart-store"
import { useToast } from "@/hooks/use-toast"

interface ProductDetailsProps {
  product: Product
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isLiked, setIsLiked] = useState(false)
  const { addItem } = useCartStore()
  const { toast } = useToast()

  const handleAddToCart = () => {
    addItem(product.id, product.price, quantity)
    toast({
      title: "Added to cart",
      description: `${quantity} x ${product.title} added to your cart.`,
    })
  }

  const handleWhatsAppClick = async () => {
    try {
      await logWhatsappEvent(product.id, product.title)
      const message = `Hi! I'm interested in ${product.title}. Can you tell me more about it?`
      const whatsappUrl = `https://wa.me/1234567890?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, "_blank")
    } catch (error) {
      console.error("Failed to log WhatsApp event:", error)
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.title,
          text: product.description,
          url: window.location.href,
        })
      } catch (error) {
        console.error("Error sharing:", error)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
    }
  }

  return (
    <div className="grid lg:grid-cols-2 gap-12">
      {/* Product Images */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-4"
      >
        {/* Main Image */}
        <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
          <img
            src={product.images[selectedImage] || "/placeholder.svg"}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Thumbnail Images */}
        {product.images.length > 1 && (
          <div className="flex space-x-3">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                  selectedImage === index ? "border-primary" : "border-border"
                }`}
              >
                <img
                  src={image || "/placeholder.svg"}
                  alt={`${product.title} ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </motion.div>

      {/* Product Info */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="space-y-6"
      >
        {/* Title and Rating */}
        <div>
          <h1 className="font-serif font-bold text-3xl lg:text-4xl text-foreground mb-3 text-balance">
            {product.title}
          </h1>
          <div className="flex items-center space-x-3 mb-4">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">(4.8) • 127 reviews</span>
          </div>
          {product.featured && <Badge className="bg-secondary text-secondary-foreground">Featured Product</Badge>}
        </div>

        {/* Price */}
        <div className="flex items-center space-x-3">
          <span className="font-bold text-3xl text-foreground">${product.price}</span>
          {product.price > 50 && (
            <span className="text-lg text-muted-foreground line-through">${(product.price * 1.2).toFixed(0)}</span>
          )}
          {product.price > 50 && (
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              Save ${(product.price * 1.2 - product.price).toFixed(0)}
            </Badge>
          )}
        </div>

        {/* Description */}
        <div>
          <h3 className="font-medium text-foreground mb-2">Description</h3>
          <p className="text-muted-foreground leading-relaxed text-pretty">{product.description}</p>
        </div>

        {/* Quantity Selector */}
        <div className="flex items-center space-x-4">
          <span className="font-medium text-foreground">Quantity:</span>
          <div className="flex items-center border border-border rounded-lg">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
            >
              <Minus className="w-4 h-4" />
            </Button>
            <span className="px-4 py-2 font-medium">{quantity}</span>
            <Button variant="ghost" size="sm" onClick={() => setQuantity(quantity + 1)} disabled={quantity >= 10}>
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <div className="flex space-x-3">
            <Button
              size="lg"
              disabled={!product.inStock}
              onClick={handleAddToCart}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              {product.inStock ? "Add to Cart" : "Out of Stock"}
            </Button>
            <Button variant="outline" size="lg" onClick={() => setIsLiked(!isLiked)}>
              <Heart className={`w-5 h-5 ${isLiked ? "fill-red-500 text-red-500" : ""}`} />
            </Button>
            <Button variant="outline" size="lg" onClick={handleShare}>
              <Share2 className="w-5 h-5" />
            </Button>
          </div>

          <Button
            variant="outline"
            size="lg"
            onClick={handleWhatsAppClick}
            className="w-full border-green-500 text-green-600 hover:bg-green-50 bg-transparent"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Chat on WhatsApp
          </Button>
        </div>

        {/* Product Features */}
        <div className="border-t border-border pt-6">
          <h3 className="font-medium text-foreground mb-3">Key Benefits</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Dermatologist tested and approved</li>
            <li>• Suitable for all skin types</li>
            <li>• Visible results in 2-4 weeks</li>
            <li>• Free from harmful chemicals</li>
            <li>• 30-day money-back guarantee</li>
          </ul>
        </div>
      </motion.div>
    </div>
  )
}
