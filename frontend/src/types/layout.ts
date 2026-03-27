export type Region = 'latium' | 'albion'
export type Category = 'residential' | 'production' | 'max'

export interface TierInfo {
  number: number
  name: string
}

export interface LayoutEntry {
  id: string
  title: string
  region: Region
  category: Category
  tier: TierInfo | null
  subcategory?: string
  imageUrl: string
  tags: string[]
  description: string
  downloadUrl: string
  designerImage: string
}

export interface FilterState {
  region: Region | null
  category: Category | null
  tier: number | null
  search: string
  tags: string[]
}
