import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Project Document | Orbit25 Cosmetics",
  description: "A–Z documentation of the Orbit25 Cosmetics website build: stack, architecture, pages, components, and ops.",
}

export default function ProjectDocumentPage() {
  return (
    <div className="container mx-auto px-4 py-12 prose prose-neutral max-w-4xl">
      <h1 className="font-serif font-bold text-3xl text-foreground mb-6">Project Document</h1>
      <p className="text-muted-foreground mb-8">Comprehensive overview of what’s been built, why, and how to operate it.</p>

      <section className="space-y-4">
        <h2 className="font-serif font-bold text-2xl text-foreground">A. Tech Stack</h2>
        <ul className="list-disc pl-6 text-muted-foreground">
          <li>Framework: Next.js 15 (App Router) with React 19</li>
          <li>Styling: Tailwind CSS 4, custom theme in <code>app/globals.css</code></li>
          <li>UI/Animations: Radix UI, framer-motion</li>
          <li>State: Zustand for cart, custom toast</li>
          <li>SEO: Next.js Metadata API</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif font-bold text-2xl text-foreground">B. Key Decisions</h2>
        <ul className="list-disc pl-6 text-muted-foreground">
          <li>Removed incompatible libraries targeting React 18 (e.g., Remix, SvelteKit, Vaul)</li>
          <li>Migrated to server-side Metadata API (no <code>next-seo</code> components)</li>
          <li>Enforced client/server boundaries for hooks and UI components</li>
          <li>Implemented mock API fallback in <code>lib/api.ts</code> to run without a backend</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif font-bold text-2xl text-foreground">C. Routes & Pages</h2>
        <ul className="list-disc pl-6 text-muted-foreground">
          <li>Home: <code>/</code> with hero, featured categories/products, category previews, reviews</li>
          <li>Product list: <code>/products</code>; Product details: <code>/products/[slug]</code> with reviews, related</li>
          <li>Categories: <code>/category</code>; Category details: <code>/category/[slug]</code></li>
          <li>Blog list: <code>/blog</code>; Blog details: <code>/blog/[slug]</code></li>
          <li>Static: <code>/about</code>, <code>/contact</code></li>
          <li>New: <code>/project-document</code> (this page)</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif font-bold text-2xl text-foreground">D. Components (Highlights)</h2>
        <ul className="list-disc pl-6 text-muted-foreground">
          <li>Layout: <code>components/layout-wrapper.tsx</code> with Navbar, Footer, PageTransition, Toaster, CartDrawer</li>
          <li>UI: Product grid/cards, details, filters; Blog hero/grid/card; Category/product sections</li>
          <li>Accessibility/UX: Loading skeletons, not-found pages, animations, sticky navbar</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif font-bold text-2xl text-foreground">E. Data & API</h2>
        <ul className="list-disc pl-6 text-muted-foreground">
          <li>Single API module: <code>lib/api.ts</code> with typed endpoints and mock data</li>
          <li>Products/Categories/Blog/Reviews endpoints with retry and graceful fallbacks</li>
          <li>Added mock support for: <code>/products/:id/reviews</code>, <code>/blog</code>, <code>/blog/:slug</code></li>
          <li>Set <code>NEXT_PUBLIC_API_URL</code> to use a real backend; otherwise mocks are used</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif font-bold text-2xl text-foreground">F. Known Fixes</h2>
        <ul className="list-disc pl-6 text-muted-foreground">
          <li>Resolved npm peer dependency issues by aligning with React 19/Next 15</li>
          <li>Fixed “Invalid hook call” sources by moving hooks to client components</li>
          <li>Updated dynamic routes to await <code>params</code> in Next 15</li>
          <li>Hardened against null API responses (reviews, blog posts)</li>
          <li>Removed extra top padding under navbar</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif font-bold text-2xl text-foreground">G. Environment & Commands</h2>
        <ul className="list-disc pl-6 text-muted-foreground">
          <li>Dev: <code>npm run dev</code>; Build: <code>npm run build</code>; Start: <code>npm run start</code></li>
          <li>Tailwind theme in <code>app/globals.css</code></li>
          <li>Typescript config: <code>tsconfig.json</code></li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif font-bold text-2xl text-foreground">H. Next Steps</h2>
        <ul className="list-disc pl-6 text-muted-foreground">
          <li>Connect real API and map IDs/slugs consistently</li>
          <li>Expand reviews system with forms and moderation</li>
          <li>Enable analytics and monitoring</li>
        </ul>
      </section>

      <div className="mt-10">
        <a href="/" className="inline-block px-4 py-2 rounded-md bg-primary text-primary-foreground hover:opacity-90">Go Home</a>
      </div>
    </div>
  )
}
