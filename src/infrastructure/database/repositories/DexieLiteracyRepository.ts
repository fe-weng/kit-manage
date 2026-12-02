import type { LiteracyProgress } from '@/domain/literacy/types'
import type { ILiteracyRepository } from '@/domain/repositories/ILiteracyRepository'
import type { KidManageDB } from '../DexieDatabase'

export class DexieLiteracyRepository implements ILiteracyRepository {
  constructor(private db: KidManageDB) {}

  listProgress(): Promise<LiteracyProgress[]> {
    return this.db.literacyProgress.toArray()
  }

  async saveProgress(progress: LiteracyProgress): Promise<void> {
    await this.db.literacyProgress.put(progress)
  }
}
