import type { LiteracyProgress } from '@/domain/literacy/types'

export interface ILiteracyRepository {
  listProgress(): Promise<LiteracyProgress[]>
  saveProgress(progress: LiteracyProgress): Promise<void>
}
