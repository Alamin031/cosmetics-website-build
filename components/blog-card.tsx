"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { BlogPost } from "@/lib/api"

interface BlogCardProps {
  post: BlogPost
}

export function BlogCard({ post }: BlogCardProps) {
  const publishedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="group bg-card rounded-2xl shadow-sm border border-border overflow-hidden hover:shadow-lg transition-all duration-300"
    >
      <div className="aspect-[16/10] overflow-hidden">
        <Link href={`/blog/${post.slug}`}>
          <img
            src={post.featuredImage || "/placeholder.svg"}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
      </div>

      <div className="p-6">
        <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{publishedDate}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>5 min read</span>
          </div>
        </div>

        <Link href={`/blog/${post.slug}`}>
          <h2 className="font-serif font-bold text-xl text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors text-balance">
            {post.title}
          </h2>
        </Link>

        <p className="text-muted-foreground mb-4 line-clamp-3 text-pretty leading-relaxed">{post.excerpt}</p>

        <Button variant="ghost" className="p-0 h-auto font-medium group" asChild>
          <Link href={`/blog/${post.slug}`}>
            Read More
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </div>
    </motion.article>
  )
}
