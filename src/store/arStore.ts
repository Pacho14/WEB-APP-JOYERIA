import { create } from 'zustand'
import type { CameraPermission, FingerPosition } from '@/types'

interface ARState {
  isActive: boolean
  cameraPermission: CameraPermission
  handDetected: boolean
  fingerPosition: FingerPosition | null
  capturedImage: string | null
  setActive: (v: boolean) => void
  setCameraPermission: (p: CameraPermission) => void
  setHandDetected: (v: boolean) => void
  setFingerPosition: (pos: FingerPosition | null) => void
  setCapturedImage: (img: string | null) => void
}

export const useARStore = create<ARState>((set) => ({
  isActive: false,
  cameraPermission: 'idle',
  handDetected: false,
  fingerPosition: null,
  capturedImage: null,
  setActive: (isActive) => set({ isActive }),
  setCameraPermission: (cameraPermission) => set({ cameraPermission }),
  setHandDetected: (handDetected) => set({ handDetected }),
  setFingerPosition: (fingerPosition) => set({ fingerPosition }),
  setCapturedImage: (capturedImage) => set({ capturedImage }),
}))
