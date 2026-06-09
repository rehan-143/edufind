import { create } from 'zustand'
import { College } from '../types/college'

interface CompareStore {
  compareList: College[]
  toggleCompare: (college: College) => void
  clearCompare: () => void
  isCompared: (id: number) => boolean
}

export const useCompareStore = create<CompareStore>((set, get) => ({
  compareList: [],
  toggleCompare: (college) => {
    const { compareList } = get()
    if (compareList.find(c => c.id === college.id)) {
      set({ compareList: compareList.filter(c => c.id !== college.id) })
    } else {
      if (compareList.length >= 3) return
      set({ compareList: [...compareList, college] })
    }
  },
  clearCompare: () => set({ compareList: [] }),
  isCompared: (id) => !!get().compareList.find(c => c.id === id),
}))