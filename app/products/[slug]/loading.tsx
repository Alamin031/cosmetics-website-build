export default function LoadingProduct() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="space-y-4">
          <div className="aspect-square rounded-2xl bg-muted animate-pulse" />
          <div className="flex space-x-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="w-20 h-20 rounded-lg bg-muted animate-pulse" />
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <div className="h-10 bg-muted rounded-md w-2/3 animate-pulse" />
          <div className="h-8 bg-muted rounded-md w-1/3 animate-pulse" />
          <div className="h-24 bg-muted rounded-md w-full animate-pulse" />
          <div className="h-12 bg-muted rounded-md w-1/2 animate-pulse" />
          <div className="h-40 bg-muted rounded-md w-full animate-pulse" />
        </div>
      </div>
    </div>
  )
}
