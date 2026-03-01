// ════════════════════════════════════════
// HOOK — useMediaPipeHands
// Detecta y trackea landmarks de dedos
// ════════════════════════════════════════
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Results } from '@mediapipe/hands'

// Índices de landmarks MediaPipe Hands
// Ver: https://developers.google.com/mediapipe/solutions/vision/hand_landmarker
const RING_FINGER_MCP = 13  // articulación base dedo anular
const RING_FINGER_PIP = 14  // articulación media dedo anular

interface FingerPosition {
  x: number  // 0–1 normalizado
  y: number  // 0–1 normalizado
  z: number  // profundidad relativa
  screenX: number  // píxeles
  screenY: number  // píxeles
}

interface UseMediaPipeHandsReturn {
  isLoaded: boolean
  isDetecting: boolean
  handDetected: boolean
  fingerPosition: FingerPosition | null
  startDetection: (videoEl: HTMLVideoElement, canvasEl: HTMLCanvasElement) => void
  stopDetection: () => void
}

export function useMediaPipeHands(): UseMediaPipeHandsReturn {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isDetecting, setIsDetecting] = useState(false)
  const [handDetected, setHandDetected] = useState(false)
  const [fingerPosition, setFingerPosition] = useState<FingerPosition | null>(null)

  const handsRef = useRef<import('@mediapipe/hands').Hands | null>(null)
  const cameraRef = useRef<import('@mediapipe/camera_utils').Camera | null>(null)
  const animFrameRef = useRef<number>()

  // Inicializa MediaPipe Hands
  const initHands = useCallback(async () => {
    const { Hands } = await import('@mediapipe/hands')

    const hands = new Hands({
      locateFile: (file) =>
        `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
    })

    hands.setOptions({
      maxNumHands: 1,
      modelComplexity: 1,
      minDetectionConfidence: 0.7,
      minTrackingConfidence: 0.6,
    })

    hands.onResults((results: Results) => {
      if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        setHandDetected(true)
        const landmarks = results.multiHandLandmarks[0]

        // Usamos el punto medio entre MCP y PIP del dedo anular
        const mcp = landmarks[RING_FINGER_MCP]
        const pip = landmarks[RING_FINGER_PIP]

        const x = (mcp.x + pip.x) / 2
        const y = (mcp.y + pip.y) / 2
        const z = (mcp.z + pip.z) / 2

        setFingerPosition({
          x, y, z,
          screenX: 0,  // se actualiza en el componente AR con dimensiones del canvas
          screenY: 0,
        })
      } else {
        setHandDetected(false)
        setFingerPosition(null)
      }
    })

    handsRef.current = hands
    setIsLoaded(true)
  }, [])

  // Inicia la detección con video y canvas
  const startDetection = useCallback(
    async (videoEl: HTMLVideoElement, canvasEl: HTMLCanvasElement) => {
      if (!handsRef.current) await initHands()

      const { Camera } = await import('@mediapipe/camera_utils')

      const camera = new Camera(videoEl, {
        onFrame: async () => {
          if (handsRef.current && videoEl.readyState >= 2) {
            await handsRef.current.send({ image: videoEl })

            // Actualiza screenX/Y con dimensiones reales del canvas
            setFingerPosition((prev) => {
              if (!prev) return null
              return {
                ...prev,
                screenX: prev.x * canvasEl.width,
                screenY: prev.y * canvasEl.height,
              }
            })
          }
        },
        width: 1280,
        height: 720,
      })

      await camera.start()
      cameraRef.current = camera
      setIsDetecting(true)
    },
    [initHands],
  )

  // Detiene la detección
  const stopDetection = useCallback(() => {
    cameraRef.current?.stop()
    cameraRef.current = null
    setIsDetecting(false)
    setHandDetected(false)
    setFingerPosition(null)
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
  }, [])

  // Cleanup al desmontar
  useEffect(() => {
    return () => {
      stopDetection()
      handsRef.current?.close()
    }
  }, [stopDetection])

  return {
    isLoaded,
    isDetecting,
    handDetected,
    fingerPosition,
    startDetection,
    stopDetection,
  }
}
