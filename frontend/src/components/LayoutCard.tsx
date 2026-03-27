import { useState } from 'react'
import type { LayoutEntry } from '../types/layout'
import { TagBadge } from './TagBadge'

interface LayoutCardProps {
  layout: LayoutEntry
  onSelect: (layout: LayoutEntry) => void
}

const regionIcons: Record<string, string> = {
  latium: 'https://anno-companion.com/117/wp-content/uploads/sites/2/2025/10/icon_2d_region_heartlands_0.png',
  albion: 'https://anno-companion.com/117/wp-content/uploads/sites/2/2025/10/icon_2d_region_wetlands_0.png',
}

export function LayoutCard({ layout, onSelect }: LayoutCardProps) {
  const [showDesigner, setShowDesigner] = useState(false)
  const tierLabel = layout.tier
    ? `T${layout.tier.number}: ${layout.tier.name}`
    : layout.subcategory ?? ''

  const currentImage = showDesigner && layout.designerImage
    ? layout.designerImage
    : layout.imageUrl

  return (
    <div
      onClick={() => onSelect(layout)}
      className="group bg-anno-bg-light rounded-xl overflow-hidden cursor-pointer border border-anno-bg-lighter hover:border-anno-parchment-dark transition-all duration-200 hover:shadow-lg hover:shadow-black/30 hover:-translate-y-0.5"
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={currentImage}
          alt={layout.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* Region badge */}
        <div className="absolute top-2 left-2 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm rounded-full px-2 py-1">
          <img src={regionIcons[layout.region]} alt={layout.region} className="w-5 h-5" />
          <span className="text-xs text-anno-parchment-light capitalize font-medium">
            {layout.region}
          </span>
        </div>
        {/* Tier badge */}
        {tierLabel && (
          <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm rounded-full px-2 py-1">
            <span className="text-xs text-anno-gold-light font-medium">{tierLabel}</span>
          </div>
        )}
        {/* Image toggle */}
        {layout.designerImage && (
          <button
            onClick={e => { e.stopPropagation(); setShowDesigner(d => !d) }}
            className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-sm rounded-lg px-2 py-1 text-xs text-white hover:bg-black/90 transition-colors flex items-center gap-1"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
            </svg>
            {showDesigner ? 'Screenshot' : 'Designer'}
          </button>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-heading text-lg font-semibold text-anno-parchment mb-2">
          {layout.title}
        </h3>

        {layout.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {layout.tags.map(tag => (
              <TagBadge key={tag} label={tag} />
            ))}
          </div>
        )}

        <p className="text-sm text-anno-text-muted line-clamp-2 mb-3">
          {layout.description}
        </p>

        <div className="flex gap-2">
          <button className="flex-1 text-center px-3 py-2 bg-anno-burgundy hover:bg-anno-burgundy-light text-white text-sm font-medium rounded-lg transition-colors">
            View
          </button>
          <a
            href={layout.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            className="flex items-center gap-1.5 px-3 py-2 bg-anno-bg-lighter hover:bg-anno-parchment-dark/30 text-anno-text text-sm font-medium rounded-lg transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            .png
          </a>
        </div>
      </div>
    </div>
  )
}
