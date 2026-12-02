import { KidManageDB } from '@/infrastructure/database/DexieDatabase'
import { DexieTaskRepository } from '@/infrastructure/database/repositories/DexieTaskRepository'
import { DexiePetRepository } from '@/infrastructure/database/repositories/DexiePetRepository'
import { DexieRewardRepository } from '@/infrastructure/database/repositories/DexieRewardRepository'
import { DexiePointRepository } from '@/infrastructure/database/repositories/DexiePointRepository'
import { DexieSnapshotRepository } from '@/infrastructure/database/repositories/DexieSnapshotRepository'
import { DexieColoringRepository } from '@/infrastructure/database/repositories/DexieColoringRepository'
import { DexieLiteracyRepository } from '@/infrastructure/database/repositories/DexieLiteracyRepository'
import { PointService } from '@/application/services/PointService'
import { TaskService } from '@/application/services/TaskService'
import { PetService } from '@/application/services/PetService'
import { RewardService } from '@/application/services/RewardService'
import { BackupService } from '@/application/services/BackupService'
import { ColoringService } from '@/application/services/ColoringService'
import { LiteracyService } from '@/application/services/LiteracyService'
import { JsonBackupAdapter } from '@/infrastructure/storage/JsonBackupAdapter'

// Infrastructure: Database
const db = new KidManageDB()

// Infrastructure: Repository implementations
const taskRepo = new DexieTaskRepository(db)
const petRepo = new DexiePetRepository(db)
const rewardRepo = new DexieRewardRepository(db)
const pointRepo = new DexiePointRepository(db)
const snapshotRepo = new DexieSnapshotRepository(db)
const coloringRepo = new DexieColoringRepository(db)
const literacyRepo = new DexieLiteracyRepository(db)
const backupAdapter = new JsonBackupAdapter(db)

// Application: Services (injected with Repository interfaces)
export const pointService = new PointService(pointRepo)
export const taskService = new TaskService(taskRepo, pointService, snapshotRepo)
export const petService = new PetService(petRepo, pointService)
export const rewardService = new RewardService(rewardRepo, pointService)
export const backupService = new BackupService(backupAdapter)
export const coloringService = new ColoringService(coloringRepo)
export const literacyService = new LiteracyService(literacyRepo)
