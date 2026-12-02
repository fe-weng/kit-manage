import type { LiteracyProgress } from '@/domain/literacy/types'

export type LiteracyPhase = 'review' | 'practice' | 'scene'

export interface LiteracyQueue {
  phase: LiteracyPhase
  characterIds: string[]
}

export function applySceneCorrect(
  existing: LiteracyProgress | undefined,
  characterId: string,
  now: number,
): LiteracyProgress {
  if (existing !== undefined && existing.litAt !== null) return existing
  return {
    characterId,
    litAt: now,
    practicedAt: existing?.practicedAt ?? null,
    reviewAt: existing?.reviewAt ?? null,
    masteredAt: existing?.masteredAt ?? null,
  }
}

export function applyPracticeAnswer(progress: LiteracyProgress, now: number): LiteracyProgress {
  if (progress.practicedAt !== null) return progress
  return { ...progress, practicedAt: now }
}

export function applyReviewAnswer(
  progress: LiteracyProgress,
  correct: boolean,
  now: number,
): LiteracyProgress {
  const masteredAt = correct && progress.masteredAt === null ? now : progress.masteredAt
  return { ...progress, reviewAt: now, masteredAt }
}

export function isDue(progress: LiteracyProgress, todayStart: number): boolean {
  if (progress.litAt === null || progress.litAt >= todayStart) return false
  if (progress.masteredAt !== null) return false
  if (progress.reviewAt === null) return true
  return progress.reviewAt < todayStart
}

export function resolveQueue(
  progressList: readonly LiteracyProgress[],
  todayStart: number,
  characterIds: readonly string[],
): LiteracyQueue {
  const byId = new Map(progressList.map((item) => [item.characterId, item]))

  const due = characterIds.filter((id) => {
    const progress = byId.get(id)
    return progress !== undefined && isDue(progress, todayStart)
  })
  if (due.length > 0) return { phase: 'review', characterIds: due }

  const allLit = characterIds.every((id) => {
    const progress = byId.get(id)
    return progress !== undefined && progress.litAt !== null
  })
  if (!allLit) return { phase: 'scene', characterIds: [] }

  const practice = characterIds.filter((id) => {
    const progress = byId.get(id)
    if (progress === undefined || progress.litAt === null) return false
    if (progress.masteredAt !== null) return false
    return progress.practicedAt === null
  })
  if (practice.length > 0) return { phase: 'practice', characterIds: practice }

  return { phase: 'scene', characterIds: [] }
}
