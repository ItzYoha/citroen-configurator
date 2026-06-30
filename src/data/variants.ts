// src/data/variants.ts
export interface Variant {
  id: string
  name: string
  subtitle: string
  price: number
  transmission: 'AT' | 'MT'
  fuel: 'Petrol' | 'Diesel'
  seats: '6 Seater' | '7 Seater'
}