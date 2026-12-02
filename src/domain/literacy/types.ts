export interface LiteracyCharacter {
  id: string
  glyph: string
  /** 点开物体时听到的话，包含口头意思 */
  speech: string
  /** 出题时听到的话 */
  prompt: string
}

export interface LiteracyHotspot {
  characterId: string
  /** 相对场景宽高的百分比 */
  x: number
  y: number
  w: number
  h: number
}

export interface LiteracyProgress {
  characterId: string
  litAt: number | null
  practicedAt: number | null
  reviewAt: number | null
  masteredAt: number | null
}
