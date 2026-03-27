import { useMemo } from 'react'
import type { LayoutEntry, FilterState } from '../types/layout'

export function useFilteredLayouts(
  layouts: LayoutEntry[],
  filters: FilterState
): LayoutEntry[] {
  return useMemo(() => {
    return layouts.filter(layout => {
      if (filters.region && layout.region !== filters.region) return false
      if (filters.category && layout.category !== filters.category) return false
      if (filters.tier !== null && layout.tier?.number !== filters.tier) return false
      if (filters.tags.length > 0 && !filters.tags.every(t => layout.tags.includes(t))) return false
      if (filters.search) {
        const q = filters.search.toLowerCase()
        const inTitle = layout.title.toLowerCase().includes(q)
        const inDesc = layout.description.toLowerCase().includes(q)
        const inTier = layout.tier?.name.toLowerCase().includes(q) ?? false
        const inSub = layout.subcategory?.toLowerCase().includes(q) ?? false
        if (!inTitle && !inDesc && !inTier && !inSub) return false
      }
      return true
    })
  }, [layouts, filters])
}
