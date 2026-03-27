import { useState, useCallback } from 'react'
import { Header } from './components/Header'
import { FilterBar } from './components/FilterBar'
import { LayoutGrid } from './components/LayoutGrid'
import { LayoutModal } from './components/LayoutModal'
import { useFilteredLayouts } from './hooks/useFilteredLayouts'
import { layouts } from './data/layouts'
import type { FilterState, LayoutEntry } from './types/layout'

function App() {
  const [filters, setFilters] = useState<FilterState>({
    region: null,
    category: null,
    tier: null,
    search: '',
    tags: [],
  })
  const [selectedLayout, setSelectedLayout] = useState<LayoutEntry | null>(null)

  const filteredLayouts = useFilteredLayouts(layouts, filters)

  const handleSelectLayout = useCallback((layout: LayoutEntry) => {
    setSelectedLayout(layout)
  }, [])

  const handleCloseModal = useCallback(() => {
    setSelectedLayout(null)
  }, [])

  const handleNavigate = useCallback((direction: 'prev' | 'next') => {
    if (!selectedLayout) return
    const idx = filteredLayouts.indexOf(selectedLayout)
    if (idx === -1) return
    const newIdx = direction === 'prev'
      ? (idx - 1 + filteredLayouts.length) % filteredLayouts.length
      : (idx + 1) % filteredLayouts.length
    setSelectedLayout(filteredLayouts[newIdx])
  }, [selectedLayout, filteredLayouts])

  return (
    <div className="min-h-screen">
      <Header />
      <FilterBar filters={filters} onFiltersChange={setFilters} layouts={layouts} />
      <main className="max-w-7xl mx-auto px-4 pb-12">
        <LayoutGrid
          layouts={filteredLayouts}
          onSelectLayout={handleSelectLayout}
        />
      </main>
      {selectedLayout && (
        <LayoutModal
          layout={selectedLayout}
          onClose={handleCloseModal}
          onNavigate={handleNavigate}
          currentIndex={filteredLayouts.indexOf(selectedLayout)}
          totalCount={filteredLayouts.length}
        />
      )}
      <footer className="border-t border-anno-bg-lighter py-6 text-center text-anno-text-muted text-sm">
        <p>
          Data from{' '}
          <a href="https://anno-companion.com/117/layouts/" target="_blank" rel="noopener noreferrer" className="text-anno-gold hover:text-anno-gold-light underline">
            Anno Companion
          </a>
          {' '} by Taludas
        </p>
      </footer>
    </div>
  )
}

export default App
