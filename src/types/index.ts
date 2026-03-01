// ════════════════════════════════════════
// GLOBAL TYPES
// ════════════════════════════════════════

export type MaterialType =
  | 'oro_amarillo_18k'
  | 'oro_blanco_18k'
  | 'oro_rosado_18k'
  | 'platino'
  | 'plata_925'

export type StoneType =
  | 'diamante'
  | 'rubi'
  | 'esmeralda'
  | 'zafiro'
  | 'sin_piedra'

export type RingType =
  | 'solitario'
  | 'eternidad'
  | 'vintage'
  | 'pave'
  | 'alianza'
  | 'cocktail'

export interface RingDefinition {
  id: string
  name: string
  collection: string
  type: RingType
  baseWeightGrams: number
  modelPath: string
  previewImage?: string
  availableMaterials: MaterialType[]
  availableStones: StoneType[]
  description?: string
}

export interface MaterialDefinition {
  id: MaterialType
  label: string
  color: string        // hex for canvas/3D tint
  metalness: number   // PBR metalness
  roughness: number   // PBR roughness
  pricePerGram: number
}

export interface StoneDefinition {
  id: StoneType
  label: string
  color: string
  price: number        // base price per stone/ring
}

export interface PriceBreakdown {
  materialCost: number
  stoneCost: number
  craftingFee: number
  margin: number
  total: number
  currency: string
}

export type UIPanel = 'catalog' | 'viewer' | 'ar'

export type CameraPermission = 'idle' | 'pending' | 'granted' | 'denied'

export interface FingerPosition {
  x: number
  y: number
  z: number
  screenX: number
  screenY: number
}
