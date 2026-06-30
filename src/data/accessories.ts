export interface Accessory {
    id: string
    name: string
    description: string
    price: number
    category: 'protection' | 'transport' | 'charging' | 'lifestyle'
  }
  
  export const accessories: Accessory[] = [
    { id: 'floor-mats', name: 'Premium Floor Mats', description: 'Custom-fit velour floor mats', price: 120, category: 'protection' },
    { id: 'boot-liner', name: 'Modular Boot Liner', description: 'Waterproof boot protection', price: 95, category: 'protection' },
    { id: 'paint-protection', name: 'Paint Protection Film', description: 'Self-healing PPF for bonnet', price: 890, category: 'protection' },
    { id: 'door-sills', name: 'Stainless Door Sills', description: 'Illuminated door sill guards', price: 220, category: 'protection' },
    { id: 'roof-bars', name: 'Flush Roof Bars', description: 'Aerodynamic flush-fit roof bars', price: 280, category: 'transport' },
    { id: 'roof-box', name: 'Aeroline Roof Box', description: '400L aerodynamic roof box', price: 450, category: 'transport' },
    { id: 'towbar', name: 'Retractable Towbar', description: 'Motorised retractable towbar', price: 1100, category: 'transport' },
    { id: 'bike-rack', name: 'Rear Bike Carrier', description: '3-bike rear-mounted carrier', price: 320, category: 'transport' },
    { id: 'home-charger', name: '7kW Home Wallbox', description: 'Smart home wallbox with app', price: 799, category: 'charging' },
    { id: 'portable-charger', name: 'Portable Emergency Charger', description: 'Multi-socket portable charger', price: 250, category: 'charging' },
    { id: 'charging-cable', name: 'Type 2 Charging Cable 7m', description: 'Premium 32A Type 2 cable', price: 180, category: 'charging' },
    { id: 'key-cover', name: 'Leather Key Cover', description: 'Hand-stitched leather key case', price: 45, category: 'lifestyle' },
    { id: 'umbrella', name: 'Citroën Auto Umbrella', description: 'Telescopic auto-open umbrella', price: 55, category: 'lifestyle' },
  ]