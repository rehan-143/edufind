import { create } from 'zustand'
import { College } from '../types/college'

interface SavedStore {
  saved: Set<number>
  toggleSave: (college: College, userId?: string) => void
  loadFromDB: (ids: number[]) => void
  clearSaved: () => void
  isSaved: (id: number) => boolean
}

export const useSavedStore = create<SavedStore>((set, get) => ({
  saved: new Set(),

  loadFromDB: (ids) => set({ saved: new Set(ids) }),

  toggleSave: async (college, userId) => {
    const isSaved = get().saved.has(college.id)
    // Optimistic UI update
    set(state => {
      const next = new Set(state.saved)
      if (isSaved) next.delete(college.id)
      else next.add(college.id)
      return { saved: next }
    })
    // Sync to DB (the API returns 401 when logged out, which is fine)
    try {
      await fetch('/api/saved', {
        method: isSaved ? 'DELETE' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collegeId: college.id }),
      })
    } catch {}
  },

  clearSaved: () => set({ saved: new Set() }),
  isSaved: (id) => get().saved.has(id),
}))