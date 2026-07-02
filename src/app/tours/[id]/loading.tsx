export default function TourDetailLoading() {
  return (
    <main className="min-h-screen pt-24 max-w-7xl mx-auto px-6 lg:px-8 py-12">
      <div className="grid lg:grid-cols-3 gap-8" aria-label="Loading tour details" aria-busy="true">
        <div className="lg:col-span-2 space-y-6">
          <div className="aspect-[16/10] shimmer rounded-2xl" />
          <div className="h-8 w-2/3 shimmer rounded" />
          <div className="h-4 w-full shimmer rounded" />
          <div className="h-4 w-5/6 shimmer rounded" />
        </div>
        <div className="h-96 shimmer rounded-2xl" />
      </div>
    </main>
  )
}
