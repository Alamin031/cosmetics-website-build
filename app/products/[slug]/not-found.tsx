export default function ProductNotFound() {
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="font-serif font-bold text-3xl text-foreground mb-4">Product Not Found</h1>
          <p className="text-muted-foreground">We couldn't find the product you're looking for.</p>
        </div>
      </main>
    </div>
  )
}
