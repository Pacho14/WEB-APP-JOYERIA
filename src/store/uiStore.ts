import { create } from 'zustand'
import type { UIPanel } from '@/types'

interface UIState {
  activePanel: UIPanel
  setActivePanel: (panel: UIPanel) => void
}

export const useUIStore = create<UIState>((set) => ({
  activePanel: 'catalog',
  setActivePanel: (panel) => set({ activePanel: panel }),
}))
