import { create } from 'zustand'
import type { MaterialType, StoneType } from '@/types'
import { RING_CATALOG } from '@/utils/catalog'

interface CustomizationState {
  selectedRingId: string
  material: MaterialType
  stone: StoneType
  size: number            // talla del anillo (ej: 15 = talla 15 EU / ~7 US)
  engraving: string       // texto grabado interior
  setRing: (id: string) => void
  setMaterial: (m: MaterialType) => void
  setStone: (s: StoneType) => void
  setSize: (n: number) => void
  setEngraving: (text: string) => void
}

export const useCustomizationStore = create<CustomizationState>((set) => ({
  selectedRingId: RING_CATALOG[0]?.id ?? '',
  material: 'oro_amarillo_18k',
  stone: 'diamante',
  size: 15,
  engraving: '',
  setRing: (id) => set({ selectedRingId: id }),
  setMaterial: (material) => set({ material }),
  setStone: (stone) => set({ stone }),
  setSize: (size) => set({ size }),
  setEngraving: (engraving) => set({ engraving }),
}))
