import type { LiteracyProgress } from '@/domain/literacy/types'

export type LessonProgressState = 'locked' | 'learning' | 'learned' | 'done'

export interface LessonProgress {
  state: LessonProgressState
  litCount: number
  masteredCount: number
  total: number
}

export interface LessonActivity {
  phase: 'scene' | 'practice' | 'done'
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

function progressMap(progressList: readonly LiteracyProgress[]): Map<string, LiteracyProgress> {
  return new Map(progressList.map((item) => [item.characterId, item]))
}

function isLit(progress: LiteracyProgress | undefined): boolean {
  return progress !== undefined && progress.litAt !== null
}

/** 字都点亮，并且当天识图已做完。若点亮后过了零点还没识图，也算学完，改走复习。 */
export function isLessonLearned(
  characterIds: readonly string[],
  progressList: readonly LiteracyProgress[],
  todayStart: number,
): boolean {
  if (characterIds.length === 0) return false
  const byId = progressMap(progressList)
  const rows = characterIds.map((id) => byId.get(id))
  if (!rows.every((row) => isLit(row))) return false
  const finishedPractice = rows.every((row) => {
    return row !== undefined && (row.practicedAt !== null || row.masteredAt !== null)
  })
  if (finishedPractice) return true
  return rows.every((row) => row !== undefined && row.litAt !== null && row.litAt < todayStart)
}

export function describeLesson(
  characterIds: readonly string[],
  progressList: readonly LiteracyProgress[],
  todayStart: number,
  unlocked: boolean,
): LessonProgress {
  const byId = progressMap(progressList)
  let litCount = 0
  let masteredCount = 0
  for (const id of characterIds) {
    const row = byId.get(id)
    if (isLit(row)) litCount += 1
    if (row !== undefined && row.masteredAt !== null) masteredCount += 1
  }
  const total = characterIds.length
  if (!unlocked) return { state: 'locked', litCount, masteredCount, total }
  if (total > 0 && masteredCount === total) return { state: 'done', litCount, masteredCount, total }
  if (isLessonLearned(characterIds, progressList, todayStart)) {
    return { state: 'learned', litCount, masteredCount, total }
  }
  return { state: 'learning', litCount, masteredCount, total }
}

export function isLessonUnlocked(
  lessonIndex: number,
  learnedFlags: readonly boolean[],
): boolean {
  if (lessonIndex === 0) return true
  return learnedFlags[lessonIndex - 1] === true
}

/** 按课程顺序收集今天要复习的字。重复出现的字只复习一次。 */
export function dueCharacterIds(
  lessons: readonly { characterIds: readonly string[] }[],
  progressList: readonly LiteracyProgress[],
  todayStart: number,
): string[] {
  const byId = progressMap(progressList)
  const seen = new Set<string>()
  const result: string[] = []
  for (const lesson of lessons) {
    for (const id of lesson.characterIds) {
      if (seen.has(id)) continue
      const progress = byId.get(id)
      if (progress === undefined || !isDue(progress, todayStart)) continue
      seen.add(id)
      result.push(id)
    }
  }
  return result
}

/** 课内活动：没学完就继续点亮或当天识图。学完后再点进来，只打开画面。 */
export function resolveLessonActivity(
  characterIds: readonly string[],
  progressList: readonly LiteracyProgress[],
  todayStart: number,
): LessonActivity {
  if (isLessonLearned(characterIds, progressList, todayStart)) {
    return { phase: 'scene', characterIds: [] }
  }
  const byId = progressMap(progressList)
  const allLit = characterIds.every((id) => isLit(byId.get(id)))
  if (!allLit) return { phase: 'scene', characterIds: [] }
  const practice = characterIds.filter((id) => {
    const progress = byId.get(id)
    if (!isLit(progress) || progress === undefined) return false
    if (progress.masteredAt !== null) return false
    return progress.practicedAt === null
  })
  if (practice.length > 0) return { phase: 'practice', characterIds: practice }
  return { phase: 'done', characterIds: [] }
}
