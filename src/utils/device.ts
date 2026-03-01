// ════════════════════════════════════════
// UTILS — Device / Camera / Share helpers
// ════════════════════════════════════════

/** Solicita acceso a la cámara trasera y retorna el MediaStream o null. */
export async function requestCameraPermission(): Promise<MediaStream | null> {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: { ideal: 'environment' },
        width: { ideal: 1280 },
        height: { ideal: 720 },
      },
      audio: false,
    })
    return stream
  } catch {
    return null
  }
}

/** Detiene todos los tracks de un MediaStream. */
export function stopCameraStream(stream: MediaStream): void {
  stream.getTracks().forEach((track) => track.stop())
}

/**
 * Combina el frame del video + el overlay del canvas AR en una imagen base64.
 * Retorna data URL (image/png).
 */
export function captureARFrame(
  video: HTMLVideoElement,
  overlayCanvas: HTMLCanvasElement,
): string {
  const w = video.videoWidth || 640
  const h = video.videoHeight || 480

  const capture = document.createElement('canvas')
  capture.width = w
  capture.height = h

  const ctx = capture.getContext('2d')!

  // Voltear horizontalmente (como aparece en pantalla — espejo)
  ctx.save()
  ctx.scale(-1, 1)
  ctx.drawImage(video, -w, 0, w, h)
  ctx.restore()

  // Superponer overlay AR
  ctx.drawImage(overlayCanvas, 0, 0, w, h)

  return capture.toDataURL('image/png')
}

/** Descarga una imagen base64 en el dispositivo del usuario. */
export function downloadImage(dataUrl: string, filename = 'aurum-ar.png'): void {
  const link = document.createElement('a')
  link.href = dataUrl
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

/** Comparte una imagen usando la Web Share API (solo móvil). */
export async function shareImage(dataUrl: string): Promise<void> {
  try {
    const blob = await (await fetch(dataUrl)).blob()
    const file = new File([blob], 'aurum-ar.png', { type: 'image/png' })
    await navigator.share({ files: [file], title: 'AURUM — Mi anillo virtual' })
  } catch {
    // fallback: copiar dataUrl al portapapeles
    await navigator.clipboard.writeText(dataUrl).catch(() => {})
  }
}

/** Detecta si el agente es móvil. */
export function detectMobile(): boolean {
  return /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(navigator.userAgent)
}

/** Detecta soporte básico de WebXR (immersive-ar). */
export async function detectWebXR(): Promise<boolean> {
  if (!('xr' in navigator)) return false
  try {
    return await (navigator as Navigator & { xr: XRSystem }).xr.isSessionSupported('immersive-ar')
  } catch {
    return false
  }
}
