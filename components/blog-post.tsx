"use client"

import { motion } from "framer-motion"
import { Calendar, Clock, Share2, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { BlogPost as BlogPostType } from "@/lib/api"

interface BlogPostProps {
  post: BlogPostType
}

export function BlogPost({ post }: BlogPostProps) {
  const publishedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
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
    <article className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="font-serif font-bold text-3xl lg:text-5xl text-foreground mb-6 text-balance">{post.title}</h1>

          <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground mb-8">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>{publishedDate}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>8 min read</span>
            </div>
          </div>

          <div className="flex items-center justify-center space-x-3">
            <Button variant="outline" size="sm" onClick={handleShare}>
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <Heart className="w-4 h-4 mr-2" />
              Save
            </Button>
          </div>
        </header>

        {/* Featured Image */}
        <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-12 shadow-lg">
          <img src={post.featuredImage || "/placeholder.svg"} alt={post.title} className="w-full h-full object-cover" />
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="prose prose-lg max-w-none"
        >
          <div className="text-lg text-muted-foreground mb-8 font-medium text-pretty leading-relaxed">
            {post.excerpt}
          </div>

          {/* Article Content */}
          <div
            className="text-foreground leading-relaxed space-y-6"
            dangerouslySetInnerHTML={{
              __html:
                post.content ||
                `
              <p>Welcome to our comprehensive guide on achieving healthy, radiant skin. In this article, we'll explore the latest skincare trends, expert-recommended routines, and product insights that can transform your daily beauty regimen.</p>
              
              <h2>Understanding Your Skin Type</h2>
              <p>The foundation of any effective skincare routine begins with understanding your unique skin type. Whether you have oily, dry, combination, or sensitive skin, tailoring your approach is crucial for optimal results.</p>
              
              <h3>Key Ingredients to Look For</h3>
              <p>Modern skincare has evolved significantly, with breakthrough ingredients that deliver visible results:</p>
              <ul>
                <li><strong>Retinol:</strong> The gold standard for anti-aging and acne treatment</li>
                <li><strong>Vitamin C:</strong> Powerful antioxidant for brightening and protection</li>
                <li><strong>Hyaluronic Acid:</strong> Superior hydration and plumping effects</li>
                <li><strong>Niacinamide:</strong> Versatile ingredient for pore refinement and oil control</li>
              </ul>
              
              <h2>Building Your Routine</h2>
              <p>A consistent skincare routine doesn't have to be complicated. Start with these essential steps and gradually introduce new products based on your skin's needs and tolerance.</p>
              
              <blockquote>
                <p>"Consistency is more important than perfection when it comes to skincare. Small, daily efforts compound into remarkable results over time."</p>
              </blockquote>
              
              <p>Remember, skincare is a journey, not a destination. Be patient with your skin, listen to its needs, and don't hesitate to consult with skincare professionals when needed.</p>
            `,
            }}
          />
        </motion.div>

        {/* Author Bio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 p-6 bg-muted/50 rounded-2xl"
        >
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-serif font-bold text-lg">O</span>
            </div>
            <div>
              <h3 className="font-medium text-foreground mb-1">Orbit25 Skincare Team</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Our team of dermatologists and skincare experts are dedicated to bringing you the latest insights and
                evidence-based advice for healthier skin.
              </p>
              <Button variant="outline" size="sm">
                Follow for More Tips
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </article>
  )
}
