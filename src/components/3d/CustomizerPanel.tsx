// ════════════════════════════════════════
// COMPONENT — CustomizerPanel
// Panel de personalización del anillo
// ════════════════════════════════════════
import { useCustomizationStore } from '@/store/customizationStore'
import { RING_CATALOG, MATERIALS, STONES } from '@/utils/catalog'
import { usePrice } from '@/hooks/usePrice'
import clsx from 'clsx'
import type { MaterialType, StoneType } from '@/types'

export function CustomizerPanel() {
  const { selectedRingId, material, stone, size, engraving, setMaterial, setStone, setSize, setEngraving } =
    useCustomizationStore()
  const { formattedTotal, breakdown } = usePrice()

  const ring = RING_CATALOG.find((r) => r.id === selectedRingId)
  if (!ring) return null

  return (
    <div className="space-y-6 font-body">
      {/* Ring title */}
      <div>
        <h3 className="font-display text-xl text-luxury-dark tracking-wide">{ring.name}</h3>
        <p className="text-[10px] uppercase tracking-widest text-luxury-muted mt-0.5">
          {ring.collection}
        </p>
      </div>

      {/* Material */}
      <div>
        <label className="text-[10px] uppercase tracking-widest text-luxury-muted block mb-2">
          Material
        </label>
        <div className="flex flex-wrap gap-2">
          {ring.availableMaterials.map((mat) => {
            const def = MATERIALS[mat]
            return (
              <button
                key={mat}
                onClick={() => setMaterial(mat as MaterialType)}
                title={def.label}
                className={clsx(
                  'flex items-center gap-2 px-3 py-1.5 border text-[10px] uppercase tracking-wide transition-all',
                  material === mat
                    ? 'border-accent text-primary bg-luxury-cream'
                    : 'border-luxury-border text-luxury-muted hover:border-accent/40',
                )}
              >
                <span
                  className="w-3 h-3 rounded-full border border-white/30 shadow-sm inline-block"
                  style={{ backgroundColor: def.color }}
                />
                {def.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Stone */}
      {ring.availableStones.length > 1 && (
        <div>
          <label className="text-[10px] uppercase tracking-widest text-luxury-muted block mb-2">
            Piedra
          </label>
          <div className="flex flex-wrap gap-2">
            {ring.availableStones.map((st) => {
              const def = STONES[st]
              return (
                <button
                  key={st}
                  onClick={() => setStone(st as StoneType)}
                  className={clsx(
                    'flex items-center gap-2 px-3 py-1.5 border text-[10px] uppercase tracking-wide transition-all',
                    stone === st
                      ? 'border-accent text-primary bg-luxury-cream'
                      : 'border-luxury-border text-luxury-muted hover:border-accent/40',
                  )}
                >
                  {def.id !== 'sin_piedra' && (
                    <span
                      className="w-3 h-3 rounded-full border border-luxury-border inline-block"
                      style={{ backgroundColor: def.color }}
                    />
                  )}
                  {def.label}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Ring size */}
      <div>
        <label className="text-[10px] uppercase tracking-widest text-luxury-muted block mb-2">
          Talla — <span className="text-primary">{size}</span>
        </label>
        <input
          type="range"
          min={10}
          max={28}
          step={0.5}
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          className="w-full accent-accent"
        />
        <div className="flex justify-between text-[9px] text-luxury-muted mt-1">
          <span>10</span>
          <span>28</span>
        </div>
      </div>

      {/* Engraving */}
      <div>
        <label className="text-[10px] uppercase tracking-widest text-luxury-muted block mb-2">
          Grabado interior
        </label>
        <input
          type="text"
          maxLength={30}
          value={engraving}
          onChange={(e) => setEngraving(e.target.value)}
          placeholder="Tu mensaje…"
          className="w-full border border-luxury-border bg-white px-3 py-2 text-sm text-luxury-dark
                     placeholder:text-luxury-muted/50 focus:outline-none focus:border-accent
                     font-body transition-colors"
        />
        <p className="text-[9px] text-luxury-muted mt-1">{engraving.length}/30 caracteres</p>
      </div>

      {/* Separator */}
      <hr className="border-luxury-border" />

      {/* Price breakdown */}
      {breakdown && (
        <div className="space-y-1.5 text-xs font-body">
          {[
            ['Material', `$${breakdown.materialCost}`],
            ['Piedra', `$${breakdown.stoneCost}`],
            ['Manufactura', `$${breakdown.craftingFee}`],
            ['Margen op.', `$${breakdown.margin}`],
          ].map(([label, val]) => (
            <div key={label} className="flex justify-between text-luxury-muted">
              <span>{label}</span>
              <span>{val}</span>
            </div>
          ))}
          <div className="flex justify-between text-primary font-medium pt-2 border-t border-luxury-border">
            <span className="font-display tracking-wide">Total</span>
            <span className="font-display text-lg">{formattedTotal}</span>
          </div>
        </div>
      )}

      {/* CTA */}
      <button
        className="w-full bg-primary text-white py-3.5 text-[11px] uppercase tracking-[0.2em]
                   font-body hover:bg-accent transition-colors duration-300"
      >
        Solicitar cotización
      </button>
    </div>
  )
}
