import { create } from 'zustand'
import type { LiteracyAnswer } from '@/application/services/LiteracyService'
import type { LiteracyProgress } from '@/domain/literacy/types'
import { literacyService } from '@/shared/container'

interface LiteracyStore {
  progress: LiteracyProgress[]
  loading: boolean
  load: () => Promise<LiteracyProgress[]>
  answerScene: (characterId: string, pickedId: string) => Promise<LiteracyAnswer>
  answerQuiz: (
    phase: 'practice' | 'review',
    characterId: string,
    pickedId: string,
  ) => Promise<LiteracyAnswer>
}

export const useLiteracyStore = create<LiteracyStore>((set) => ({
  progress: [],
  loading: false,

  load: async () => {
    set({ loading: true })
    try {
      const progress = await literacyService.loadProgress()
      set({ progress, loading: false })
      return progress
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },

  answerScene: async (characterId, pickedId) => {
    const result = await literacyService.answerScene(characterId, pickedId)
    set({ progress: result.progress })
    return result
  },

  answerQuiz: async (phase, characterId, pickedId) => {
    const result = await literacyService.answerQuiz(phase, characterId, pickedId)
    set({ progress: result.progress })
    return result
  },
}))
