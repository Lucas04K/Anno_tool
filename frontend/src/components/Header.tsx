export function Header() {
  return (
    <header className="border-b border-anno-bg-lighter">
      <div className="max-w-7xl mx-auto px-4 py-6 flex items-center gap-4">
        <img
          src="https://anno-companion.com/117/wp-content/uploads/sites/2/2025/10/cropped-logo_small-192x192.png"
          alt="Anno Companion"
          className="w-12 h-12 rounded-lg"
        />
        <div>
          <h1 className="font-heading text-2xl md:text-3xl font-semibold text-anno-parchment tracking-wide">
            Anno 117 Layouts
          </h1>
          <p className="text-sm text-anno-text-muted">
            Browse and preview building layouts
          </p>
        </div>
      </div>
    </header>
  )
}
