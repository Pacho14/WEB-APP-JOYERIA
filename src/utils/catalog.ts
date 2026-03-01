// ════════════════════════════════════════
// CATALOG — Materiales, piedras y anillos
// ════════════════════════════════════════
import type { MaterialDefinition, MaterialType, StoneDefinition, StoneType, RingDefinition } from '@/types'

// ── MATERIALES ────────────────────────────────────────────────────
export const MATERIALS: Record<MaterialType, MaterialDefinition> = {
  oro_amarillo_18k: {
    id: 'oro_amarillo_18k',
    label: 'Oro Amarillo 18k',
    color: '#C9A84C',
    metalness: 0.95,
    roughness: 0.1,
    pricePerGram: 62.0,
  },
  oro_blanco_18k: {
    id: 'oro_blanco_18k',
    label: 'Oro Blanco 18k',
    color: '#E8E4DC',
    metalness: 0.95,
    roughness: 0.08,
    pricePerGram: 64.0,
  },
  oro_rosado_18k: {
    id: 'oro_rosado_18k',
    label: 'Oro Rosado 18k',
    color: '#D4977A',
    metalness: 0.9,
    roughness: 0.12,
    pricePerGram: 63.0,
  },
  platino: {
    id: 'platino',
    label: 'Platino',
    color: '#D0CFD0',
    metalness: 0.98,
    roughness: 0.06,
    pricePerGram: 95.0,
  },
  plata_925: {
    id: 'plata_925',
    label: 'Plata 925',
    color: '#C0BFBE',
    metalness: 0.9,
    roughness: 0.15,
    pricePerGram: 0.95,
  },
}

// ── PIEDRAS ───────────────────────────────────────────────────────
export const STONES: Record<StoneType, StoneDefinition> = {
  diamante: {
    id: 'diamante',
    label: 'Diamante',
    color: '#E8F4FF',
    price: 900,
  },
  rubi: {
    id: 'rubi',
    label: 'Rubí',
    color: '#C0392B',
    price: 450,
  },
  esmeralda: {
    id: 'esmeralda',
    label: 'Esmeralda',
    color: '#27AE60',
    price: 500,
  },
  zafiro: {
    id: 'zafiro',
    label: 'Zafiro',
    color: '#2980B9',
    price: 380,
  },
  sin_piedra: {
    id: 'sin_piedra',
    label: 'Sin piedra',
    color: 'transparent',
    price: 0,
  },
}

// ── CONFIGURACIÓN DE PRECIOS ──────────────────────────────────────
export const PRICING_CONFIG = {
  craftingFee: 120,      // USD — costo base de manufactura por anillo
  marginPercent: 0.35,   // 35% margen operativo
}

// ── CATÁLOGO DE ANILLOS ───────────────────────────────────────────
export const RING_CATALOG: RingDefinition[] = [
  {
    id: 'solitario-clasico',
    name: 'Solitario Clásico',
    collection: 'Eternidad',
    type: 'solitario',
    baseWeightGrams: 4.2,
    modelPath: '/models/solitario-clasico.glb',
    availableMaterials: ['oro_amarillo_18k', 'oro_blanco_18k', 'platino'],
    availableStones: ['diamante', 'rubi', 'zafiro'],
    description: 'El clásico de todos los tiempos. Un diamante en montura de cuatro garras.',
  },
  {
    id: 'eternidad-pave',
    name: 'Eternidad Pavé',
    collection: 'Infinito',
    type: 'eternidad',
    baseWeightGrams: 5.8,
    modelPath: '/models/eternidad-pave.glb',
    availableMaterials: ['oro_amarillo_18k', 'oro_blanco_18k', 'oro_rosado_18k', 'platino'],
    availableStones: ['diamante', 'sin_piedra'],
    description: 'Banda de eternidad con brillantes pavé que rodean todo el aro.',
  },
  {
    id: 'vintage-art-deco',
    name: 'Vintage Art Déco',
    collection: 'Héritage',
    type: 'vintage',
    baseWeightGrams: 6.5,
    modelPath: '/models/vintage-art-deco.glb',
    availableMaterials: ['platino', 'oro_blanco_18k', 'oro_amarillo_18k'],
    availableStones: ['diamante', 'esmeralda', 'zafiro', 'rubi'],
    description: 'Inspirado en los años 20, con ornamentación geométrica y filigrana.',
  },
  {
    id: 'alianza-contemporanea',
    name: 'Alianza Contemporánea',
    collection: 'Modern',
    type: 'alianza',
    baseWeightGrams: 3.8,
    modelPath: '/models/alianza-contemporanea.glb',
    availableMaterials: ['oro_amarillo_18k', 'oro_blanco_18k', 'oro_rosado_18k', 'plata_925'],
    availableStones: ['sin_piedra'],
    description: 'Diseño minimalista con acabado satinado y bordes pulidos.',
  },
  {
    id: 'cocktail-floral',
    name: 'Cóctel Floral',
    collection: 'Blossom',
    type: 'cocktail',
    baseWeightGrams: 8.2,
    modelPath: '/models/cocktail-floral.glb',
    availableMaterials: ['oro_amarillo_18k', 'oro_rosado_18k'],
    availableStones: ['rubi', 'esmeralda', 'zafiro', 'diamante'],
    description: 'Anillo cóctel con diseño floral, ideal para ocasiones especiales.',
  },
]
