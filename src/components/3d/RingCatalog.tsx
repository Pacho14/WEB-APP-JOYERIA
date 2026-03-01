// ════════════════════════════════════════
// COMPONENT — RingCatalog
// Listado y selector de anillos del catálogo
// ════════════════════════════════════════
import { useCustomizationStore } from '@/store/customizationStore'
import { useUIStore } from '@/store/uiStore'
import { RING_CATALOG } from '@/utils/catalog'
import clsx from 'clsx'

export function RingCatalog() {
  const { selectedRingId, setRing } = useCustomizationStore()
  const { setActivePanel } = useUIStore()

  const handleSelect = (id: string) => {
    setRing(id)
    setActivePanel('viewer')
  }

  return (
    <div className="space-y-2">
      <h2 className="font-display text-2xl text-luxury-dark mb-4 tracking-wide">
        Nuestra Colección
      </h2>

      <div className="grid grid-cols-1 gap-3">
        {RING_CATALOG.map((ring) => (
          <button
            key={ring.id}
            onClick={() => handleSelect(ring.id)}
            className={clsx(
              'w-full text-left p-4 border transition-all duration-200',
              'hover:border-accent/60 hover:bg-luxury-cream',
              selectedRingId === ring.id
                ? 'border-accent bg-luxury-cream'
                : 'border-luxury-border bg-white',
            )}
          >
            <div className="flex justify-between items-start gap-3">
              <div>
                <p className="font-body text-sm font-medium text-luxury-dark">{ring.name}</p>
                <p className="font-body text-[10px] uppercase tracking-widest text-luxury-muted mt-0.5">
                  {ring.collection}
                </p>
                {ring.description && (
                  <p className="font-body text-xs text-luxury-muted mt-2 leading-relaxed line-clamp-2">
                    {ring.description}
                  </p>
                )}
              </div>
              <div className="flex-shrink-0 text-right">
                <span
                  className={clsx(
                    'text-[9px] uppercase tracking-widest font-body px-2 py-0.5',
                    selectedRingId === ring.id
                      ? 'bg-accent text-white'
                      : 'bg-luxury-border text-luxury-muted',
                  )}
                >
                  {ring.type}
                </span>
              </div>
            </div>

            {/* Material chips */}
            <div className="flex gap-1.5 mt-3 flex-wrap">
              {ring.availableMaterials.slice(0, 4).map((mat) => (
                <span
                  key={mat}
                  className="text-[9px] uppercase tracking-wide font-body px-2 py-0.5 border border-luxury-border text-luxury-muted"
                >
                  {mat.replace(/_/g, ' ')}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
