import type { LiteracyCharacter, LiteracyHotspot } from './types'

/** 第一课「户外」。顺序就是练习和复习的出题顺序。 */
export const OUTDOOR_CHARACTERS: readonly LiteracyCharacter[] = [
  { id: 'ri', glyph: '日', speech: '日，太阳', prompt: '哪个是日' },
  { id: 'shan', glyph: '山', speech: '山', prompt: '哪个是山' },
  { id: 'shui', glyph: '水', speech: '水', prompt: '哪个是水' },
  { id: 'ren', glyph: '人', speech: '人', prompt: '哪个是人' },
  { id: 'mu', glyph: '木', speech: '木，树', prompt: '哪个是木' },
  { id: 'huo', glyph: '火', speech: '火', prompt: '哪个是火' },
  { id: 'tu', glyph: '土', speech: '土，土地', prompt: '哪个是土' },
  { id: 'tian', glyph: '天', speech: '天', prompt: '哪个是天' },
]

export const OUTDOOR_CHARACTER_IDS: readonly string[] = OUTDOOR_CHARACTERS.map((item) => item.id)

/** 热区互不重叠。从上到下：云、太阳、远山、树与人与火、溪水、近处土地。 */
export const OUTDOOR_HOTSPOTS: readonly LiteracyHotspot[] = [
  { characterId: 'tian', x: 4, y: 6, w: 52, h: 24 },
  { characterId: 'ri', x: 62, y: 4, w: 32, h: 28 },
  { characterId: 'shan', x: 4, y: 34, w: 92, h: 24 },
  { characterId: 'mu', x: 3, y: 62, w: 28, h: 38 },
  { characterId: 'ren', x: 36, y: 64, w: 26, h: 38 },
  { characterId: 'huo', x: 70, y: 74, w: 24, h: 26 },
  { characterId: 'shui', x: 6, y: 106, w: 88, h: 18 },
  { characterId: 'tu', x: 0, y: 128, w: 100, h: 18 },
]

export function findOutdoorCharacter(characterId: string): LiteracyCharacter | undefined {
  return OUTDOOR_CHARACTERS.find((item) => item.id === characterId)
}
