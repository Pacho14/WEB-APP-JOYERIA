// ════════════════════════════════════════
// PRICING ENGINE — Desacoplado del render 3D
// Fórmula: precio = (peso × valor_material) + valor_piedra + margen
// ════════════════════════════════════════
import type { MaterialType, StoneType, PriceBreakdown } from '@/types'
import { MATERIALS, STONES, PRICING_CONFIG } from './catalog'

/**
 * Calcula el precio completo de un anillo configurado.
 * Esta función es pura (sin side effects) y fácilmente testeable.
 */
export function calculatePrice(
  weightGrams: number,
  material: MaterialType,
  stone: StoneType,
): PriceBreakdown {
  const mat = MATERIALS[material]
  const st = STONES[stone]

  if (!mat || !st) {
    throw new Error(`Material o piedra inválidos: ${material}, ${stone}`)
  }

  // 1. Costo de material (peso × precio/gramo)
  const materialCost = weightGrams * mat.pricePerGram

  // 2. Costo de piedra (precio base por diseño)
  const stoneCost = st.price

  // 3. Fee de manufactura (fijo por anillo)
  const craftingFee = PRICING_CONFIG.craftingFee

  // 4. Subtotal antes de margen
  const subtotal = materialCost + stoneCost + craftingFee

  // 5. Margen operativo
  const margin = subtotal * PRICING_CONFIG.marginPercent

  // 6. Total final
  const total = subtotal + margin

  return {
    materialCost: round(materialCost),
    stoneCost: round(stoneCost),
    craftingFee: round(craftingFee),
    margin: round(margin),
    total: round(total),
    currency: 'USD',
  }
}

/**
 * Formatea un número como precio en USD.
 */
export function formatPrice(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

/**
 * Calcula precio por cambio de material manteniendo piedra y peso constantes.
 * Útil para comparador rápido de metales.
 */
export function compareMaterialPrices(
  weightGrams: number,
  stone: StoneType,
  materials: MaterialType[],
): Record<MaterialType, number> {
  return materials.reduce(
    (acc, mat) => {
      acc[mat] = calculatePrice(weightGrams, mat, stone).total
      return acc
    },
    {} as Record<MaterialType, number>,
  )
}

// Helper
function round(n: number): number {
  return Math.round(n * 100) / 100
}

/**
 * Retorna precio estimado por gramo de metal dado material.
 * Para mostrar en UI.
 */
export function getMaterialPricePerGram(material: MaterialType): number {
  return MATERIALS[material]?.pricePerGram ?? 0
}

/**
 * Retorna precio base de piedra seleccionada.
 */
export function getStonBasePrice(stone: StoneType): number {
  return STONES[stone]?.price ?? 0
}
