import type { LiteracyCharacter } from './types'
import { OUTDOOR_CHARACTERS } from './outdoorLesson'

export interface LiteracyLesson {
  id: string
  title: string
  characters: readonly LiteracyCharacter[]
}

/** 课程顺序就是解锁顺序。学完前面一课，下一课才打开。 */
export const LITERACY_LESSONS: readonly LiteracyLesson[] = [
  { id: 'outdoor', title: '户外', characters: OUTDOOR_CHARACTERS },
]

export function lessonCharacterIds(lesson: LiteracyLesson): readonly string[] {
  return lesson.characters.map((item) => item.id)
}

export function findLiteracyLesson(lessonId: string): LiteracyLesson | undefined {
  return LITERACY_LESSONS.find((lesson) => lesson.id === lessonId)
}

export function findLiteracyCharacter(characterId: string): LiteracyCharacter | undefined {
  for (const lesson of LITERACY_LESSONS) {
    const found = lesson.characters.find((item) => item.id === characterId)
    if (found !== undefined) return found
  }
  return undefined
}

export function lessonOfCharacter(characterId: string): LiteracyLesson | undefined {
  return LITERACY_LESSONS.find((lesson) => lesson.characters.some((item) => item.id === characterId))
}
