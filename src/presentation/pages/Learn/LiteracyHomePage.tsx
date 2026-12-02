import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Check, Lock } from '@phosphor-icons/react'
import {
  LITERACY_LESSONS,
  lessonCharacterIds,
  type LiteracyLesson,
} from '@/domain/literacy/lessons'
import { getTodayStart } from '@/domain/rules/DateUtils'
import {
  describeLesson,
  dueCharacterIds,
  isLessonLearned,
  isLessonUnlocked,
  type LessonProgress,
  type LessonProgressState,
} from '@/domain/rules/LiteracyProgressRule'
import { useLiteracyStore } from '@/presentation/hooks/useLiteracyStore'
import { ROUTES, literacyLessonPath } from '@/shared/constants'

const NODE = 88
const STEP = 176
const START_Y = 72

interface MapPoint {
  x: number
  y: number
}

function statusText(state: LessonProgressState, litCount: number, total: number): string {
  if (state === 'locked') return '未解锁'
  if (state === 'learning' && litCount < total) return `${litCount}/${total}`
  if (state === 'learning') return '识图中'
  if (state === 'done') return '已完成'
  return '已学完'
}

function ringColor(state: LessonProgressState): string {
  if (state === 'learning') return '#FF9BB0'
  if (state === 'learned') return '#7ECFC0'
  if (state === 'done') return '#FFD56A'
  return '#E4D8D0'
}

function lessonPoints(count: number): MapPoint[] {
  return Array.from({ length: count }, (_, index) => ({
    x: index % 2 === 0 ? 32 : 68,
    y: START_Y + index * STEP,
  }))
}

function roadPath(points: readonly MapPoint[]): string {
  const first = points[0]
  if (first === undefined) return ''
  let path = `M ${first.x} ${first.y}`
  for (let index = 1; index < points.length; index += 1) {
    const prev = points[index - 1]
    const next = points[index]
    if (prev === undefined || next === undefined) continue
    const midY = (prev.y + next.y) / 2
    path += ` C ${prev.x} ${midY}, ${next.x} ${midY}, ${next.x} ${next.y}`
  }
  return path
}

function LessonFace({ lessonId }: { lessonId: string }) {
  if (lessonId !== 'outdoor') {
    return <span style={{ fontSize: 28, fontWeight: 700 }}>字</span>
  }
  return (
    <svg viewBox="0 0 64 64" width="72" height="72" aria-hidden="true">
      <rect width="64" height="64" fill="#D9F4FF" />
      <circle cx="48" cy="16" r="8" fill="#FFD56A" />
      <circle cx="45" cy="13" r="3" fill="#FFF6C4" />
      <path d="M4 34 C16 26 26 28 40 34 C50 24 58 26 64 32 V40 H4 Z" fill="#F6C6E4" />
      <path d="M0 38 C18 30 30 34 64 28 V64 H0 Z" fill="#B6F2C0" />
      <circle cx="18" cy="46" r="7" fill="#8BE7A0" />
      <rect x="16" y="50" width="4" height="8" rx="2" fill="#E8B48C" />
    </svg>
  )
}

interface LessonStopProps {
  lesson: LiteracyLesson
  point: MapPoint
  progress: LessonProgress
  unlocked: boolean
  onOpen: () => void
}

function LessonStop({ lesson, point, progress, unlocked, onOpen }: LessonStopProps) {
  const circle = (
    <span className="relative" style={{ width: NODE, height: NODE }}>
      <span
        className="flex items-center justify-center overflow-hidden bg-white"
        style={{
          width: NODE,
          height: NODE,
          borderRadius: 999,
          border: `5px solid ${ringColor(progress.state)}`,
          boxShadow: '0 8px 0 rgba(255, 155, 176, 0.28)',
          opacity: unlocked ? 1 : 0.72,
        }}
      >
        <LessonFace lessonId={lesson.id} />
      </span>
      {!unlocked && (
        <span
          className="absolute flex items-center justify-center"
          style={{
            width: 36,
            height: 36,
            borderRadius: 999,
            background: '#FFFFFF',
            right: -2,
            bottom: -2,
          }}
        >
          <Lock size={18} weight="bold" color="#C4A8E0" />
        </span>
      )}
      {progress.state === 'done' && (
        <span
          className="absolute flex items-center justify-center"
          style={{
            width: 28,
            height: 28,
            borderRadius: 999,
            background: '#FFD56A',
            right: -2,
            bottom: -2,
          }}
        >
          <Check size={16} weight="bold" color="#4A4A4A" />
        </span>
      )}
    </span>
  )
  const caption = (
    <span style={{ display: 'block', marginTop: 8, width: 120, textAlign: 'center' }}>
      <span style={{ display: 'block', fontSize: 18, fontWeight: 700 }}>{lesson.title}</span>
      <span style={{ display: 'block', marginTop: 2, fontSize: 13, color: 'var(--color-text-sub)' }}>
        {statusText(progress.state, progress.litCount, progress.total)}
      </span>
    </span>
  )
  const position = {
    position: 'absolute' as const,
    left: `${point.x}%`,
    top: point.y,
    transform: 'translate(-50%, -44px)',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
  }

  if (!unlocked) {
    return (
      <div style={position}>
        <span className="relative">{circle}</span>
        {caption}
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={onOpen}
      className="relative"
      style={{ ...position, border: 'none', background: 'none', cursor: 'pointer', padding: 0 }}
    >
      {circle}
      {caption}
    </button>
  )
}

export default function LiteracyHomePage() {
  const navigate = useNavigate()
  const progress = useLiteracyStore((state) => state.progress)
  const load = useLiteracyStore((state) => state.load)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    void load().finally(() => {
      if (!cancelled) setReady(true)
    })
    return () => {
      cancelled = true
    }
  }, [load])

  const todayStart = getTodayStart()
  const learnedFlags = LITERACY_LESSONS.map((lesson) => {
    return isLessonLearned(lessonCharacterIds(lesson), progress, todayStart)
  })
  const dueIds = dueCharacterIds(
    LITERACY_LESSONS.map((lesson) => ({ characterIds: lessonCharacterIds(lesson) })),
    progress,
    todayStart,
  )
  const stops = lessonPoints(LITERACY_LESSONS.length)
  const lastStop = stops[stops.length - 1]
  const trail = lastStop === undefined
    ? stops
    : [...stops, { x: lastStop.x > 50 ? 34 : 66, y: lastStop.y + 120 }]
  const mapHeight = (trail[trail.length - 1]?.y ?? START_Y) + 96

  return (
    <div
      className="flex flex-col min-h-full"
      style={{
        paddingTop: 'calc(var(--safe-top, 0px) + 12px)',
        paddingBottom: 24,
        background: 'linear-gradient(180deg, #FFF0F6 0%, #E7F8FF 42%, #E9FBE8 100%)',
      }}
    >
      <div className="flex items-center" style={{ gap: 8, padding: '0 16px' }}>
        <button
          type="button"
          aria-label="返回学习"
          onClick={() => navigate(ROUTES.LEARN)}
          className="bg-white shadow-clay flex items-center justify-center"
          style={{ width: 48, height: 48, borderRadius: 16, border: 'none', cursor: 'pointer' }}
        >
          <ArrowLeft size={22} weight="bold" color="#FF9BB0" />
        </button>
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>识字</h1>
      </div>
      {!ready && (
        <p style={{ margin: '16px', color: 'var(--color-text-sub)' }}>正在打开…</p>
      )}
      {ready && dueIds.length > 0 && (
        <button
          type="button"
          onClick={() => navigate(ROUTES.LITERACY_REVIEW)}
          className="bg-white shadow-clay"
          style={{
            alignSelf: 'center',
            marginTop: 16,
            minHeight: 48,
            padding: '0 18px',
            border: 'none',
            borderRadius: 999,
            cursor: 'pointer',
            fontSize: 16,
            fontWeight: 700,
            color: '#4A4A4A',
          }}
        >
          今日复习 · {dueIds.length} 个字
        </button>
      )}
      {ready && (
        <div className="relative" style={{ height: mapHeight, marginTop: 8 }}>
          <svg
            viewBox={`0 0 100 ${mapHeight}`}
            width="100%"
            height={mapHeight}
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{ position: 'absolute', inset: 0 }}
          >
            <path
              d={roadPath(trail)}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="22"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={roadPath(trail)}
              fill="none"
              stroke="#FFD0DE"
              strokeWidth="14"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {LITERACY_LESSONS.map((lesson, index) => {
            const point = stops[index]
            if (point === undefined) return null
            const ids = lessonCharacterIds(lesson)
            const unlocked = isLessonUnlocked(index, learnedFlags)
            const described = describeLesson(ids, progress, todayStart, unlocked)
            return (
              <LessonStop
                key={lesson.id}
                lesson={lesson}
                point={point}
                progress={described}
                unlocked={unlocked}
                onOpen={() => navigate(literacyLessonPath(lesson.id))}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}
