export type Rooms = 1 | 2 | 3 | 4
export const views = ['Mountains', 'Courtyard', 'City'] as const
export type View = typeof views[number]
export type Apartment = {
  id: string
  rooms: Rooms
  area: number
  floor: number
  building: string
  view: View
  price: number // millions of tenge
}

// Fictional units. The order is the default order in the catalog.
const rows: [id: string, rooms: Rooms, area: number, price: number, view: View][] = [
  ['A304', 1, 42.5, 32.5, 'Courtyard'],
  ['B502', 2, 64.2, 48.9, 'Mountains'],
  ['A703', 3, 88.6, 69.4, 'Mountains'],
  ['B601', 4, 121.8, 95.5, 'Mountains'],
  ['A205', 2, 62.3, 46.4, 'Courtyard'],
  ['B404', 1, 44.1, 33.8, 'City'],
  ['B803', 3, 90.2, 74.2, 'Mountains'],
  ['A501', 4, 124.8, 96.3, 'City'],
  ['B302', 2, 65.4, 49.2, 'Mountains'],
  ['A604', 1, 42.5, 34.2, 'Courtyard'],
  ['A402', 2, 63.8, 49.5, 'Mountains'],
  ['B203', 3, 86.5, 65.7, 'Courtyard'],
  ['A801', 4, 125, 105, 'Mountains'],
  ['B605', 2, 62.3, 47.6, 'Courtyard'],
  ['A504', 1, 43.2, 33.1, 'City'],
  ['A303', 3, 88.6, 67.1, 'Mountains'],
  ['B704', 1, 45.6, 36.6, 'Mountains'],
  ['B201', 4, 117.5, 89.2, 'Courtyard'],
  ['A803', 3, 90.2, 73.6, 'City'],
  ['A702', 2, 64.2, 51.8, 'Mountains'],
  ['B301', 4, 119.6, 92.8, 'City'],
  ['B204', 1, 42.5, 32.7, 'City'],
  ['A405', 2, 62.3, 46.9, 'Courtyard'],
  ['B503', 3, 86.5, 66.3, 'Courtyard'],
]

export const apartments: Apartment[] = rows.map(([id, rooms, area, price, view]) => ({
  id, rooms, area, price, view, building: id[0], floor: Number(id[1]),
}))

export type Range = [number, number]
export type Filters = {
  rooms: Rooms[]
  price: Range
  area: Range
  floor: Range
  building: string
  view: View | ''
}
function limits(key: 'price' | 'area' | 'floor'): Range {
  const values = apartments.map(a => a[key])
  return [Math.min(...values), Math.max(...values)]
}
export const defaults: Filters = {
  rooms: [], price: limits('price'), area: limits('area'), floor: limits('floor'), building: '', view: '',
}

export const sortOptions = ['Recommended', 'Lowest price', 'Highest price', 'Smallest area', 'Largest area'] as const
export type Order = typeof sortOptions[number]
const between = (n: number, [from, to]: Range) => n >= from && n <= to

export function filterApartments(filters: Filters, order: Order = 'Recommended') {
  const {rooms, price, area, floor, view, building} = filters
  const result = apartments.filter(a =>
    (!rooms.length || rooms.includes(a.rooms)) &&
    between(a.price, price) && between(a.area, area) && between(a.floor, floor) &&
    (!view || view === a.view) && (!building || building === a.building)
  )
  switch (order) {
    case 'Lowest price': return result.sort((a,b) => a.price - b.price)
    case 'Highest price': return result.sort((a,b) => b.price - a.price)
    case 'Smallest area': return result.sort((a,b) => a.area - b.area)
    case 'Largest area': return result.sort((a,b) => b.area - a.area)
    default: return result
  }
}
