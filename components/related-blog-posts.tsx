"use client"

import { motion } from "framer-motion"
import { BlogCard } from "@/components/blog-card"
import type { BlogPost } from "@/lib/api"

interface RelatedBlogPostsProps {
  posts: BlogPost[]
}

export function RelatedBlogPosts({ posts }: RelatedBlogPostsProps) {
  if (posts.length === 0) return null

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="space-y-8"
    >
      <div className="text-center">
        <h2 className="font-serif font-bold text-2xl lg:text-3xl text-foreground mb-4 text-balance">
          Related Articles
        </h2>
        <p className="text-muted-foreground text-pretty">
          Continue your skincare journey with these expert-recommended reads
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <BlogCard post={post} />
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
