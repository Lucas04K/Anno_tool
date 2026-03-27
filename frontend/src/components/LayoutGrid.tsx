import type { LayoutEntry } from '../types/layout'
import { LayoutCard } from './LayoutCard'

interface LayoutGridProps {
  layouts: LayoutEntry[]
  onSelectLayout: (layout: LayoutEntry) => void
}

export function LayoutGrid({ layouts, onSelectLayout }: LayoutGridProps) {
  if (layouts.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-anno-text-muted text-lg">No layouts found matching your filters.</p>
        <p className="text-anno-text-muted text-sm mt-2">Try adjusting your search or filter criteria.</p>
      </div>
    )
  }

  return (
    <>
      <p className="text-anno-text-muted text-sm mb-4">
        {layouts.length} layout{layouts.length !== 1 ? 's' : ''}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {layouts.map(layout => (
          <LayoutCard
            key={layout.id}
            layout={layout}
            onSelect={onSelectLayout}
          />
        ))}
      </div>
    </>
  )
}
