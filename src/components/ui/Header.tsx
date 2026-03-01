import { useUIStore } from '@/store/uiStore'
import { useCustomizationStore } from '@/store/customizationStore'
import { usePrice } from '@/hooks/usePrice'
import { useDevice } from '@/hooks/useDevice'
import clsx from 'clsx'
import type { UIPanel } from '@/types'

const NAV_ITEMS: { id: UIPanel; label: string }[] = [
  { id: 'catalog', label: 'Catálogo' },
  { id: 'viewer', label: 'Personalizar' },
  { id: 'ar', label: 'Probador AR' },
]

export function Header() {
  const { activePanel, setActivePanel } = useUIStore()
  const { isMobile } = useDevice()
  const { formattedTotal } = usePrice()

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-luxury-border">
      <div className="max-w-screen-xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <span className="font-display text-2xl tracking-[0.3em] text-primary select-none">
            AURUM
          </span>

          {/* Nav */}
          <nav className="flex gap-1">
            {NAV_ITEMS.map((item) => {
              if (item.id === 'ar' && !isMobile) return null
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePanel(item.id)}
                  className={clsx(
                    'px-3 py-2 text-[11px] uppercase tracking-widest font-body transition-colors',
                    activePanel === item.id
                      ? 'text-primary border-b-2 border-accent'
                      : 'text-luxury-muted hover:text-primary',
                  )}
                >
                  {item.label}
                </button>
              )
            })}
          </nav>

          {/* Price badge */}
          <div className="text-right hidden md:block">
            <p className="text-[9px] uppercase tracking-widest text-luxury-muted font-body">
              Precio estimado
            </p>
            <p className="font-display text-lg text-primary tracking-wide">{formattedTotal}</p>
          </div>
        </div>
      </div>
    </header>
  )
}
