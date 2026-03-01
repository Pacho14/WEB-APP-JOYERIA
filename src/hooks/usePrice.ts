import { useMemo } from 'react'
import { useCustomizationStore } from '@/store/customizationStore'
import { RING_CATALOG } from '@/utils/catalog'
import { calculatePrice, formatPrice } from '@/utils/pricing'
import type { PriceBreakdown } from '@/types'

interface UsePriceReturn {
  breakdown: PriceBreakdown | null
  formattedTotal: string
}

export function usePrice(): UsePriceReturn {
  const { selectedRingId, material, stone } = useCustomizationStore()

  return useMemo(() => {
    const ring = RING_CATALOG.find((r) => r.id === selectedRingId)
    if (!ring) return { breakdown: null, formattedTotal: '—' }

    try {
      const breakdown = calculatePrice(ring.baseWeightGrams, material, stone)
      return { breakdown, formattedTotal: formatPrice(breakdown.total) }
    } catch {
      return { breakdown: null, formattedTotal: '—' }
    }
  }, [selectedRingId, material, stone])
}
