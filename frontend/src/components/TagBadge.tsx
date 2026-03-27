interface TagBadgeProps {
  label: string
  active?: boolean
  onClick?: () => void
}

const tagColors: Record<string, string> = {
  'Full Coverage': 'bg-green-800/60 text-green-200',
  'Good Coverage': 'bg-yellow-800/60 text-yellow-200',
  'Dirt Road': 'bg-amber-800/60 text-amber-200',
  'Paved Road': 'bg-slate-600/60 text-slate-200',
  'Production': 'bg-blue-800/60 text-blue-200',
  'Full Supply': 'bg-purple-800/60 text-purple-200',
  '45° Grid': 'bg-cyan-800/60 text-cyan-200',
  'Villa': 'bg-rose-800/60 text-rose-200',
  'Swamp': 'bg-emerald-800/60 text-emerald-200',
}

const defaultColor = 'bg-anno-bg-lighter text-anno-text-muted'

export function TagBadge({ label, active, onClick }: TagBadgeProps) {
  const color = active
    ? 'bg-anno-burgundy text-white'
    : tagColors[label] ?? defaultColor

  return (
    <span
      onClick={onClick}
      className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${color} ${onClick ? 'cursor-pointer hover:opacity-80 transition-opacity' : ''}`}
    >
      {label}
    </span>
  )
}
