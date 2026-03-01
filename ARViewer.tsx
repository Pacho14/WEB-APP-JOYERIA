// ════════════════════════════════════════
// COMPONENT — ARViewer
// Experiencia AR con MediaPipe Hands
// Solo se activa en dispositivos móviles
// ════════════════════════════════════════
import { useEffect, useRef, useState, useCallback } from 'react'
import { useARStore } from '@/store/arStore'
import { useCustomizationStore } from '@/store/customizationStore'
import { useMediaPipeHands } from '@/hooks/useMediaPipeHands'
import { useDevice } from '@/hooks/useDevice'
import { MATERIALS, RING_CATALOG } from '@/utils/catalog'
import { requestCameraPermission, stopCameraStream, captureARFrame, downloadImage, shareImage } from '@/utils/device'
import clsx from 'clsx'

export function ARViewer() {
  const { isMobile, supportsWebXR } = useDevice()
  const { isActive, setActive, cameraPermission, setCameraPermission, handDetected, fingerPosition, capturedImage, setCapturedImage } = useARStore()
  const { selectedRingId, material } = useCustomizationStore()
  const { startDetection, stopDetection, fingerPosition: mpFingerPos, handDetected: mpHandDetected } = useMediaPipeHands()

  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const animRef = useRef<number>()
  const [showCapture, setShowCapture] = useState(false)

  // Sync MediaPipe state al store
  useEffect(() => {
    useARStore.getState().setHandDetected(mpHandDetected)
    useARStore.getState().setFingerPosition(mpFingerPos)
  }, [mpHandDetected, mpFingerPos])

  // Render loop — dibuja anillo sobre canvas
  const renderARLoop = useCallback(() => {
    const canvas = canvasRef.current
    const video = videoRef.current
    if (!canvas || !video) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = video.videoWidth || 640
    canvas.height = video.videoHeight || 480

    // Limpia frame
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Si hay dedo detectado, dibuja el anillo en esa posición
    const fp = useARStore.getState().fingerPosition
    if (fp && useARStore.getState().handDetected) {
      const x = fp.x * canvas.width
      const y = fp.y * canvas.height
      const ringSize = 60  // tamaño base del anillo en px, ajustar con z

      // Obtiene color del material seleccionado
      const mat = MATERIALS[material]
      const ringColor = mat?.color ?? '#C9A84C'

      // Dibuja anillo SVG como path en canvas
      drawRingOnCanvas(ctx, x, y, ringSize, ringColor)

      // Detector visual de punto
      ctx.beginPath()
      ctx.arc(x, y, 4, 0, Math.PI * 2)
      ctx.fillStyle = '#D9A404'
      ctx.fill()
    }

    animRef.current = requestAnimationFrame(renderARLoop)
  }, [material])

  // Activa AR
  const startAR = async () => {
    setCameraPermission('pending')
    const stream = await requestCameraPermission()

    if (!stream) {
      setCameraPermission('denied')
      return
    }

    streamRef.current = stream
    setCameraPermission('granted')

    if (videoRef.current) {
      videoRef.current.srcObject = stream
      await videoRef.current.play()
    }

    // Inicia finger tracking
    if (videoRef.current && canvasRef.current) {
      await startDetection(videoRef.current, canvasRef.current)
    }

    setActive(true)
    animRef.current = requestAnimationFrame(renderARLoop)
  }

  // Desactiva AR
  const stopAR = () => {
    stopDetection()
    if (streamRef.current) {
      stopCameraStream(streamRef.current)
      streamRef.current = null
    }
    if (videoRef.current) videoRef.current.srcObject = null
    if (animRef.current) cancelAnimationFrame(animRef.current)
    setActive(false)
    setCameraPermission('idle')
  }

  // Captura fotografía
  const handleCapture = () => {
    if (!videoRef.current || !canvasRef.current) return
    const img = captureARFrame(videoRef.current, canvasRef.current)
    setCapturedImage(img)
    setShowCapture(true)
  }

  // Cleanup
  useEffect(() => {
    return () => {
      stopAR()
    }
  }, [])

  // ── FALLBACK DESKTOP ──────────────────
  if (!isMobile) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[400px] bg-luxury-cream border border-luxury-border p-8 text-center">
        <div className="text-4xl mb-4 opacity-40">📱</div>
        <h3 className="font-display text-xl text-luxury-dark mb-2">AR disponible en móvil</h3>
        <p className="text-sm text-luxury-muted font-body tracking-wide max-w-xs leading-relaxed">
          Abre esta aplicación desde tu smartphone para activar el probador de anillos en
          realidad aumentada con seguimiento de dedos.
        </p>
        <div className="mt-6 px-4 py-2 border border-luxury-border">
          <p className="text-[10px] uppercase tracking-widest text-luxury-muted font-body">
            {window.location.host}
          </p>
        </div>
      </div>
    )
  }

  // ── CAPTURE PREVIEW ───────────────────
  if (showCapture && capturedImage) {
    return (
      <div className="relative h-full bg-black">
        <img src={capturedImage} alt="Captura AR" className="w-full h-full object-cover" />
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 space-y-3">
          <button
            onClick={() => downloadImage(capturedImage)}
            className="w-full bg-accent text-white py-3 text-[11px] uppercase tracking-widest font-body"
          >
            ⬇ Descargar Imagen
          </button>
          {typeof navigator.share !== 'undefined' && (
            <button
              onClick={() => shareImage(capturedImage)}
              className="w-full bg-white/10 border border-white/20 text-white py-3 text-[11px] uppercase tracking-widest font-body"
            >
              ↗ Compartir
            </button>
          )}
          <button
            onClick={() => setShowCapture(false)}
            className="w-full border border-white/20 text-white/70 py-3 text-[11px] uppercase tracking-widest font-body"
          >
            ← Volver a AR
          </button>
        </div>
      </div>
    )
  }

  // ── AR VIEW ───────────────────────────
  return (
    <div className="relative h-full min-h-[500px] bg-black overflow-hidden">

      {/* Video de cámara */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        playsInline
        muted
        style={{ transform: 'scaleX(-1)' }}  // espejo para cámara frontal
      />

      {/* Canvas AR overlay */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ transform: 'scaleX(-1)' }}
      />

      {/* Status indicator */}
      {isActive && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2
                        bg-black/60 backdrop-blur-sm border border-white/10 px-4 py-2">
          <span className={clsx(
            'w-2 h-2 rounded-full animate-pulse',
            handDetected ? 'bg-green-400' : 'bg-accent',
          )} />
          <span className="text-[10px] uppercase tracking-widest text-white font-body">
            {handDetected ? 'Mano detectada ✓' : 'Buscando mano…'}
          </span>
        </div>
      )}

      {/* Corner AR brackets */}
      {isActive && (
        <>
          <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-accent/60" />
          <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-accent/60" />
          <div className="absolute bottom-20 left-4 w-6 h-6 border-b-2 border-l-2 border-accent/60" />
          <div className="absolute bottom-20 right-4 w-6 h-6 border-b-2 border-r-2 border-accent/60" />
        </>
      )}

      {/* Controls */}
      <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/80">
        {!isActive ? (
          <button
            onClick={startAR}
            disabled={cameraPermission === 'pending'}
            className="w-full bg-primary text-white py-4 text-[11px] uppercase tracking-[0.2em] font-body
                       disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {cameraPermission === 'pending' ? '…Solicitando cámara' : '📷 Activar AR'}
          </button>
        ) : (
          <div className="flex gap-3">
            <button
              onClick={stopAR}
              className="border border-white/20 text-white/70 py-3 px-4 text-[10px] uppercase tracking-widest font-body"
            >
              ✕ Detener
            </button>
            <button
              onClick={handleCapture}
              className="flex-1 bg-white text-luxury-dark py-3 text-[11px] uppercase tracking-widest font-body font-medium"
            >
              ◎ Capturar
            </button>
          </div>
        )}

        {cameraPermission === 'denied' && (
          <p className="text-red-400 text-[10px] text-center mt-2 font-body tracking-wide">
            Acceso a cámara denegado. Habilita en configuración del navegador.
          </p>
        )}
      </div>

      {/* Idle state */}
      {!isActive && cameraPermission === 'idle' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center pointer-events-none">
          <div className="text-5xl mb-4 opacity-30">💍</div>
          <p className="text-white/40 text-sm font-body tracking-wide">
            Activa la cámara para probar el anillo en tu dedo
          </p>
        </div>
      )}
    </div>
  )
}

// ── Draw ring on canvas ───────────────────
function drawRingOnCanvas(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
) {
  ctx.save()
  ctx.translate(x, y)

  // Sombra del anillo
  ctx.shadowColor = color
  ctx.shadowBlur = 20

  // Anillo exterior
  ctx.beginPath()
  ctx.arc(0, 0, size / 2, 0, Math.PI * 2)
  ctx.strokeStyle = color
  ctx.lineWidth = size * 0.18
  ctx.stroke()

  // Brillo superior
  const gradient = ctx.createLinearGradient(-size / 2, -size / 2, size / 2, size / 2)
  gradient.addColorStop(0, 'rgba(255,255,255,0.4)')
  gradient.addColorStop(0.5, 'rgba(255,255,255,0)')
  ctx.beginPath()
  ctx.arc(0, 0, size / 2, 0, Math.PI * 2)
  ctx.strokeStyle = gradient
  ctx.lineWidth = size * 0.06
  ctx.stroke()

  ctx.restore()
}
