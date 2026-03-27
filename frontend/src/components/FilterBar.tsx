import { useMemo } from 'react'
import type { LayoutEntry, FilterState, Region, Category } from '../types/layout'
import { TagBadge } from './TagBadge'

interface FilterBarProps {
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
  layouts: LayoutEntry[]
}

const regionIcons: Record<string, string> = {
  latium: 'https://anno-companion.com/117/wp-content/uploads/sites/2/2025/10/icon_2d_region_heartlands_0.png',
  albion: 'https://anno-companion.com/117/wp-content/uploads/sites/2/2025/10/icon_2d_region_wetlands_0.png',
}

const categories: { value: Category; label: string }[] = [
  { value: 'residential', label: 'Residential' },
  { value: 'production', label: 'Production' },
  { value: 'max', label: 'Max-Layouts' },
]

export function FilterBar({ filters, onFiltersChange, layouts }: FilterBarProps) {
  const availableTiers = useMemo(() => {
    const filtered = layouts.filter(l => {
      if (filters.region && l.region !== filters.region) return false
      if (filters.category && l.category !== filters.category) return false
      return true
    })
    const tierMap = new Map<number, string>()
    for (const l of filtered) {
      if (l.tier) tierMap.set(l.tier.number, l.tier.name)
    }
    return Array.from(tierMap.entries())
      .sort(([a], [b]) => a - b)
      .map(([number, name]) => ({ number, name }))
  }, [layouts, filters.region, filters.category])

  const availableTags = useMemo(() => {
    const tags = new Set<string>()
    for (const l of layouts) {
      if (filters.region && l.region !== filters.region) continue
      if (filters.category && l.category !== filters.category) continue
      for (const t of l.tags) tags.add(t)
    }
    return Array.from(tags).sort()
  }, [layouts, filters.region, filters.category])

  const update = (partial: Partial<FilterState>) => {
    onFiltersChange({ ...filters, ...partial })
  }

  const toggleRegion = (region: Region) => {
    update({
      region: filters.region === region ? null : region,
      tier: null,
      tags: [],
    })
  }

  const toggleCategory = (category: Category) => {
    update({
      category: filters.category === category ? null : category,
      tier: null,
      tags: [],
    })
  }

  const toggleTier = (tier: number) => {
    update({ tier: filters.tier === tier ? null : tier })
  }

  const toggleTag = (tag: string) => {
    const tags = filters.tags.includes(tag)
      ? filters.tags.filter(t => t !== tag)
      : [...filters.tags, tag]
    update({ tags })
  }

  return (
    <div className="sticky top-0 z-20 bg-anno-bg/95 backdrop-blur-sm border-b border-anno-bg-lighter">
      <div className="max-w-7xl mx-auto px-4 py-3">
        {/* Row 1: Region + Category + Search */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Region Toggle */}
          <div className="flex items-center gap-1 bg-anno-bg-light rounded-lg p-1">
            {(['latium', 'albion'] as Region[]).map(region => (
              <button
                key={region}
                onClick={() => toggleRegion(region)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  filters.region === region
                    ? 'bg-anno-burgundy text-white'
                    : 'text-anno-text-muted hover:text-anno-text hover:bg-anno-bg-lighter'
                }`}
              >
                <img src={regionIcons[region]} alt="" className="w-4 h-4" />
                <span className="capitalize">{region}</span>
              </button>
            ))}
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1 bg-anno-bg-light rounded-lg p-1">
            {categories.map(cat => (
              <button
                key={cat.value}
                onClick={() => toggleCategory(cat.value)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  filters.category === cat.value
                    ? 'bg-anno-burgundy text-white'
                    : 'text-anno-text-muted hover:text-anno-text hover:bg-anno-bg-lighter'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-anno-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search layouts..."
                value={filters.search}
                onChange={e => update({ search: e.target.value })}
                className="w-full bg-anno-bg-light border border-anno-bg-lighter rounded-lg pl-9 pr-3 py-1.5 text-sm text-anno-text placeholder:text-anno-text-muted focus:outline-none focus:border-anno-parchment-dark"
              />
            </div>
          </div>
        </div>

        {/* Row 2: Tiers + Tags */}
        {(availableTiers.length > 0 || availableTags.length > 0) && (
          <div className="flex flex-wrap items-center gap-2 mt-2">
            {availableTiers.map(tier => (
              <button
                key={tier.number}
                onClick={() => toggleTier(tier.number)}
                className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors border ${
                  filters.tier === tier.number
                    ? 'bg-anno-gold text-white border-anno-gold'
                    : 'border-anno-bg-lighter text-anno-text-muted hover:border-anno-gold-light hover:text-anno-gold-light'
                }`}
              >
                T{tier.number}: {tier.name}
              </button>
            ))}
            {availableTiers.length > 0 && availableTags.length > 0 && (
              <div className="w-px h-5 bg-anno-bg-lighter" />
            )}
            {availableTags.map(tag => (
              <TagBadge
                key={tag}
                label={tag}
                active={filters.tags.includes(tag)}
                onClick={() => toggleTag(tag)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
