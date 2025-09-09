"use client"

import { motion } from "framer-motion"
import { BlogCard } from "@/components/blog-card"
import type { BlogPost } from "@/lib/api"

interface BlogGridProps {
  posts: BlogPost[]
}

export function BlogGrid({ posts }: BlogGridProps) {
  if (!Array.isArray(posts) || posts.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="font-medium text-lg text-foreground mb-2">No posts found</h3>
        <p className="text-muted-foreground">Try adjusting your filters or check back later for new content.</p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-serif font-bold text-2xl text-foreground">Latest Articles</h2>
        <p className="text-sm text-muted-foreground">Showing {posts.length} posts</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <BlogCard post={post} />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
