"use client"

import { NextSeo, ProductJsonLd, ArticleJsonLd, BreadcrumbJsonLd, OrganizationJsonLd } from "next-seo"

interface SEOHeadProps {
  title: string
  description: string
  canonical?: string
  openGraph?: {
    title?: string
    description?: string
    images?: Array<{
      url: string
      width?: number
      height?: number
      alt?: string
    }>
    type?: string
  }
  keywords?: string[]
  breadcrumbs?: Array<{
    name: string
    url: string
  }>
  noindex?: boolean
  schema?: any
}

export function SEOHead({
  title,
  description,
  canonical,
  openGraph,
  keywords,
  breadcrumbs,
  noindex,
  schema,
}: SEOHeadProps) {
  return (
    <>
      <NextSeo
        title={title}
        description={description}
        canonical={canonical}
        noindex={noindex}
        openGraph={{
          title: openGraph?.title || title,
          description: openGraph?.description || description,
          images: openGraph?.images || [],
          type: openGraph?.type || "website",
          site_name: "Orbit25 Cosmetics",
          url: canonical,
        }}
        twitter={{
          cardType: "summary_large_image",
          site: "@orbit25cosmetics",
          handle: "@orbit25cosmetics",
        }}
        additionalMetaTags={[
          {
            name: "keywords",
            content: keywords?.join(", ") || "cosmetics, skincare, beauty",
          },
          {
            name: "author",
            content: "Orbit25 Cosmetics",
          },
          {
            name: "robots",
            content: noindex ? "noindex,nofollow" : "index,follow",
          },
          {
            name: "viewport",
            content: "width=device-width, initial-scale=1",
          },
          {
            name: "theme-color",
            content: "#F5B2D6",
          },
          {
            property: "fb:app_id",
            content: "your-facebook-app-id",
          },
        ]}
        additionalLinkTags={[
          {
            rel: "icon",
            href: "/favicon.ico",
          },
          {
            rel: "apple-touch-icon",
            href: "/apple-touch-icon.png",
            sizes: "180x180",
          },
          {
            rel: "manifest",
            href: "/site.webmanifest",
          },
        ]}
      />

      {/* Organization Schema */}
      <OrganizationJsonLd
        type="Organization"
        id="https://orbit25.com"
        name="Orbit25 Cosmetics"
        url="https://orbit25.com"
        logo="https://orbit25.com/logo.png"
        sameAs={[
          "https://www.facebook.com/orbit25cosmetics",
          "https://www.instagram.com/orbit25cosmetics",
          "https://twitter.com/orbit25cosmetics",
        ]}
        contactPoints={[
          {
            telephone: "+1-555-123-4567",
            contactType: "customer service",
            availableLanguage: ["English"],
          },
        ]}
      />

      {/* Breadcrumbs Schema */}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <BreadcrumbJsonLd
          itemListElements={breadcrumbs.map((crumb, index) => ({
            position: index + 1,
            name: crumb.name,
            item: crumb.url,
          }))}
        />
      )}

      {/* Custom Schema */}
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />}
    </>
  )
}

// Product-specific SEO component
interface ProductSEOProps {
  product: {
    title: string
    description: string
    price: number
    images: string[]
    slug: string
  }
}

export function ProductSEO({ product }: ProductSEOProps) {
  const breadcrumbs = [
    { name: "Home", url: "https://orbit25.com" },
    { name: "Products", url: "https://orbit25.com/products" },
    { name: product.title, url: `https://orbit25.com/products/${product.slug}` },
  ]

  return (
    <>
      <SEOHead
        title={`${product.title} - Premium Skincare | Orbit25 Cosmetics`}
        description={`${product.description} - Premium skincare solution from Orbit25. Free shipping on orders over $50.`}
        canonical={`https://orbit25.com/products/${product.slug}`}
        openGraph={{
          title: product.title,
          description: product.description,
          images: product.images.map((img) => ({
            url: img,
            width: 800,
            height: 600,
            alt: product.title,
          })),
          type: "product",
        }}
        keywords={["cosmetics", "skincare", product.title.toLowerCase(), "beauty", "premium skincare"]}
        breadcrumbs={breadcrumbs}
      />
      <ProductJsonLd
        productName={product.title}
        images={product.images}
        description={product.description}
        brand="Orbit25"
        manufacturerName="Orbit25 Cosmetics"
        offers={[
          {
            price: product.price.toString(),
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            url: `https://orbit25.com/products/${product.slug}`,
            seller: {
              name: "Orbit25 Cosmetics",
            },
            shippingDetails: {
              shippingRate: {
                value: "0",
                currency: "USD",
              },
              shippingDestination: {
                addressCountry: "US",
              },
              deliveryTime: {
                handlingTime: {
                  minValue: 1,
                  maxValue: 2,
                  unitCode: "DAY",
                },
                transitTime: {
                  minValue: 3,
                  maxValue: 7,
                  unitCode: "DAY",
                },
              },
            },
          },
        ]}
        aggregateRating={{
          ratingValue: "4.8",
          reviewCount: "127",
        }}
        reviews={[
          {
            author: "Sarah M.",
            datePublished: "2024-01-15",
            reviewBody: "Amazing product! I saw results within just 2 weeks.",
            name: "Great results!",
            reviewRating: {
              bestRating: "5",
              ratingValue: "5",
              worstRating: "1",
            },
          },
        ]}
      />
    </>
  )
}

// Blog post SEO component
interface BlogSEOProps {
  post: {
    title: string
    excerpt: string
    slug: string
    featuredImage: string
    publishedAt: string
    seo?: {
      title?: string
      description?: string
      keywords?: string[]
    }
  }
}

export function BlogSEO({ post }: BlogSEOProps) {
  return (
    <>
      <SEOHead
        title={post.seo?.title || `${post.title} - Orbit25 Blog`}
        description={post.seo?.description || post.excerpt}
        canonical={`https://orbit25.com/blog/${post.slug}`}
        openGraph={{
          title: post.title,
          description: post.excerpt,
          images: [
            {
              url: post.featuredImage,
              width: 1200,
              height: 630,
              alt: post.title,
            },
          ],
          type: "article",
        }}
        keywords={post.seo?.keywords || ["skincare", "beauty", "cosmetics"]}
      />
      <ArticleJsonLd
        url={`https://orbit25.com/blog/${post.slug}`}
        title={post.title}
        images={[post.featuredImage]}
        datePublished={post.publishedAt}
        authorName="Orbit25 Team"
        publisherName="Orbit25 Cosmetics"
        publisherLogo="https://orbit25.com/logo.png"
        description={post.excerpt}
      />
    </>
  )
}

// Category-specific SEO component
interface CategorySEOProps {
  category: {
    name: string
    description: string
    slug: string
    image: string
    productCount: number
  }
}

export function CategorySEO({ category }: CategorySEOProps) {
  const breadcrumbs = [
    { name: "Home", url: "https://orbit25.com" },
    { name: "Categories", url: "https://orbit25.com/categories" },
    { name: category.name, url: `https://orbit25.com/category/${category.slug}` },
  ]

  return (
    <SEOHead
      title={`${category.name} Products - Orbit25 Cosmetics`}
      description={`Shop our ${category.name.toLowerCase()} collection. ${category.description} - ${category.productCount} products available.`}
      canonical={`https://orbit25.com/category/${category.slug}`}
      openGraph={{
        title: `${category.name} Skincare Products`,
        description: category.description,
        images: [
          {
            url: category.image,
            width: 1200,
            height: 630,
            alt: category.name,
          },
        ],
        type: "website",
      }}
      keywords={["cosmetics", "skincare", category.name.toLowerCase(), "beauty products"]}
      breadcrumbs={breadcrumbs}
    />
  )
}
