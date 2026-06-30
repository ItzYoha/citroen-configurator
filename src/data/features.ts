export interface FeatureItem {
  id: string
  name: string
  price: number
  details: string[]
}

export interface FeatureGroup {
  category: string
  items: FeatureItem[]
}