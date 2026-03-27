import { useEffect, useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import type { LayoutEntry } from '../types/layout'
import { TagBadge } from './TagBadge'

interface LayoutModalProps {
  layout: LayoutEntry
  onClose: () => void
  onNavigate: (direction: 'prev' | 'next') => void
  currentIndex: number
  totalCount: number
}

export function LayoutModal({ layout, onClose, onNavigate, currentIndex, totalCount }: LayoutModalProps) {
  const [activeTab, setActiveTab] = useState<'screenshot' | 'designer'>('screenshot')

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose()
    if (e.key === 'ArrowLeft') onNavigate('prev')
    if (e.key === 'ArrowRight') onNavigate('next')
  }, [onClose, onNavigate])

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [handleKeyDown])

  const tierLabel = layout.tier
    ? `Tier ${layout.tier.number}: ${layout.tier.name}`
    : layout.subcategory ?? ''

  const currentImage = activeTab === 'designer' && layout.designerImage
    ? layout.designerImage
    : layout.imageUrl

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-anno-bg-light rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-anno-bg-lighter shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-anno-bg-lighter shrink-0">
          <div>
            <h2 className="font-heading text-xl font-semibold text-anno-parchment">
              {layout.title}
            </h2>
            <div className="flex items-center gap-2 mt-1 text-sm text-anno-text-muted">
              <span className="capitalize">{layout.region}</span>
              <span>-</span>
              <span className="capitalize">{layout.category}</span>
              {tierLabel && (
                <>
                  <span>-</span>
                  <span className="text-anno-gold-light">{tierLabel}</span>
                </>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-anno-text-muted">
              {currentIndex + 1} / {totalCount}
            </span>
            <button onClick={onClose} className="p-2 hover:bg-anno-bg-lighter rounded-lg transition-colors text-anno-text-muted hover:text-anno-text">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Tab Bar */}
        {layout.designerImage && (
          <div className="flex gap-1 px-4 pt-3 shrink-0">
            <button
              onClick={() => setActiveTab('screenshot')}
              className={`px-4 py-2 rounded-t-lg text-sm font-medium transition-colors ${
                activeTab === 'screenshot'
                  ? 'bg-anno-bg text-anno-parchment'
                  : 'text-anno-text-muted hover:text-anno-text'
              }`}
            >
              Screenshot
            </button>
            <button
              onClick={() => setActiveTab('designer')}
              className={`px-4 py-2 rounded-t-lg text-sm font-medium transition-colors ${
                activeTab === 'designer'
                  ? 'bg-anno-bg text-anno-parchment'
                  : 'text-anno-text-muted hover:text-anno-text'
              }`}
            >
              Anno Designer
            </button>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-auto p-4">
          <div className="flex flex-col items-center">
            <img
              src={currentImage}
              alt={layout.title}
              className="max-w-full max-h-[60vh] rounded-lg object-contain"
            />
          </div>

          <div className="mt-4 space-y-3">
            {layout.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {layout.tags.map(tag => (
                  <TagBadge key={tag} label={tag} />
                ))}
              </div>
            )}
            <p className="text-sm text-anno-text leading-relaxed">
              {layout.description}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-4 border-t border-anno-bg-lighter shrink-0">
          <div className="flex gap-2">
            <button
              onClick={() => onNavigate('prev')}
              className="flex items-center gap-1 px-3 py-2 bg-anno-bg-lighter hover:bg-anno-parchment-dark/30 rounded-lg text-sm text-anno-text transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Previous
            </button>
            <button
              onClick={() => onNavigate('next')}
              className="flex items-center gap-1 px-3 py-2 bg-anno-bg-lighter hover:bg-anno-parchment-dark/30 rounded-lg text-sm text-anno-text transition-colors"
            >
              Next
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          <a
            href={layout.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-anno-burgundy hover:bg-anno-burgundy-light text-white rounded-lg text-sm font-medium transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download .png
          </a>
        </div>
      </div>
    </div>,
    document.body
  )
}
