import { create } from 'zustand'

type ToastType = 'success' | 'info' | 'warning' | 'error'

interface ToastStore {
  msg: string
  type: ToastType
  visible: boolean
  showToast: (msg: string, type?: ToastType) => void
}

export const useToastStore = create<ToastStore>((set) => ({
  msg: '', type: 'success', visible: false,
  showToast: (msg, type = 'success') => {
    set({ msg, type, visible: true })
    setTimeout(() => set({ visible: false }), 3000)
  },
}))

export function useToast() {
  return useToastStore(s => s.showToast)
}