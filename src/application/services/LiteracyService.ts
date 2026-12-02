import type { LiteracyProgress } from '@/domain/literacy/types'
import type { ILiteracyRepository } from '@/domain/repositories/ILiteracyRepository'
import {
  applyPracticeAnswer,
  applyReviewAnswer,
  applySceneCorrect,
} from '@/domain/rules/LiteracyProgressRule'

export interface LiteracyAnswer {
  correct: boolean
  progress: LiteracyProgress[]
}

export class LiteracyService {
  constructor(private repo: ILiteracyRepository) {}

  loadProgress(): Promise<LiteracyProgress[]> {
    return this.repo.listProgress()
  }

  async answerScene(characterId: string, pickedId: string): Promise<LiteracyAnswer> {
    if (characterId !== pickedId) {
      return { correct: false, progress: await this.repo.listProgress() }
    }
    const all = await this.repo.listProgress()
    const existing = all.find((item) => item.characterId === characterId)
    if (existing === undefined || existing.litAt === null) {
      await this.repo.saveProgress(applySceneCorrect(existing, characterId, Date.now()))
    }
    return { correct: true, progress: await this.repo.listProgress() }
  }

  async answerQuiz(
    phase: 'practice' | 'review',
    characterId: string,
    pickedId: string,
  ): Promise<LiteracyAnswer> {
    const correct = characterId === pickedId
    const all = await this.repo.listProgress()
    const existing = all.find((item) => item.characterId === characterId)
    if (existing === undefined || existing.litAt === null) {
      return { correct, progress: all }
    }
    const now = Date.now()
    const next = phase === 'practice'
      ? applyPracticeAnswer(existing, now)
      : applyReviewAnswer(existing, correct, now)
    await this.repo.saveProgress(next)
    return { correct, progress: await this.repo.listProgress() }
  }
}
