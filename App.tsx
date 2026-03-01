// ════════════════════════════════════════
// APP — Main Application Layout
// ════════════════════════════════════════
import { lazy, Suspense } from 'react'
import { Header } from '@/components/ui/Header'
import { useUIStore } from '@/store/uiStore'
import { useDevice } from '@/hooks/useDevice'

// Lazy loading de módulos pesados
const RingViewer3D = lazy(() => import('@/components/3d/RingViewer3D').then(m => ({ default: m.RingViewer3D })))
const CustomizerPanel = lazy(() => import('@/components/3d/CustomizerPanel').then(m => ({ default: m.CustomizerPanel })))
const RingCatalog = lazy(() => import('@/components/3d/RingCatalog').then(m => ({ default: m.RingCatalog })))
const ARViewer = lazy(() => import('@/components/ar/ARViewer').then(m => ({ default: m.ARViewer })))

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-luxury-border border-t-accent rounded-full animate-spin" />
        <p className="text-[10px] uppercase tracking-widest text-luxury-muted font-body">Cargando…</p>
      </div>
    </div>
  )
}

export function App() {
  const { activePanel } = useUIStore()
  const { isMobile } = useDevice()

  return (
    <div className="min-h-screen bg-white font-body" style={{ fontFamily: "'Jost', system-ui, sans-serif" }}>
      <Header />

      <main className="max-w-screen-xl mx-auto px-4 md:px-8 py-6">

        {/* ── CATALOG PANEL ── */}
        {activePanel === 'catalog' && (
          <Suspense fallback={<LoadingSpinner />}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
              <div className="md:col-span-2">
                <RingCatalog />
              </div>
              <div>
                <div className="sticky top-24">
                  <div className="aspect-square mb-4">
                    <RingViewer3D />
                  </div>
                  <p className="text-[10px] uppercase tracking-widest text-luxury-muted text-center font-body">
                    Selecciona un diseño para visualizarlo
                  </p>
                </div>
              </div>
            </div>
          </Suspense>
        )}

        {/* ── CUSTOMIZER / 3D VIEWER PANEL ── */}
        {activePanel === 'viewer' && (
          <Suspense fallback={<LoadingSpinner />}>
            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_300px] gap-6 animate-fade-in">
              {/* Left: Catalog sidebar */}
              <aside className="hidden lg:block">
                <RingCatalog />
              </aside>

              {/* Center: 3D Viewer */}
              <section>
                <div className="aspect-[4/3] lg:aspect-auto lg:h-[600px]">
                  <RingViewer3D />
                </div>

                {/* Mobile: show catalog inline */}
                <div className="lg:hidden mt-4">
                  <RingCatalog />
                </div>
              </section>

              {/* Right: Customizer */}
              <aside>
                <CustomizerPanel />
              </aside>
            </div>
          </Suspense>
        )}

        {/* ── AR PANEL ── */}
        {activePanel === 'ar' && (
          <Suspense fallback={<LoadingSpinner />}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
              {/* AR Viewer */}
              <div className="h-[600px] md:h-auto">
                <ARViewer />
              </div>

              {/* Side: info + customizer simplificado */}
              <div className="flex flex-col gap-4">
                {/* Instrucciones AR */}
                <div className="border border-luxury-border p-6">
                  <h2 className="font-display text-xl text-luxury-dark mb-3">Cómo usarlo</h2>
                  <ol className="space-y-3">
                    {[
                      'Activa la cámara trasera de tu dispositivo.',
                      'Muestra tu mano con el dedo anular extendido.',
                      'El sistema detectará tu dedo automáticamente.',
                      'Personaliza el anillo con los controles de la derecha.',
                      'Captura y comparte tu foto.',
                    ].map((step, i) => (
                      <li key={i} className="flex gap-3 text-sm text-luxury-muted font-body leading-relaxed">
                        <span className="flex-shrink-0 w-5 h-5 border border-accent/40 text-accent text-[10px] flex items-center justify-center font-body">
                          {i + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Customizer simplificado en AR */}
                <CustomizerPanel />
              </div>
            </div>
          </Suspense>
        )}
      </main>

      {/* Footer minimal */}
      <footer className="border-t border-luxury-border mt-16 py-8 px-4 md:px-8">
        <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-display text-lg tracking-[0.3em] text-primary">AURUM</span>
          <p className="text-[10px] uppercase tracking-widest text-luxury-muted font-body">
            © {new Date().getFullYear()} Aurum Joyería. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            {['Privacidad', 'Términos', 'Contacto'].map((l) => (
              <a key={l} href="#" className="text-[10px] uppercase tracking-widest text-luxury-muted hover:text-primary font-body transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
