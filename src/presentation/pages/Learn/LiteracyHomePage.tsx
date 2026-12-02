import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from '@phosphor-icons/react'
import {
  LITERACY_LESSONS,
  lessonCharacterIds,
} from '@/domain/literacy/lessons'
import { getTodayStart } from '@/domain/rules/DateUtils'
import {
  describeLesson,
  dueCharacterIds,
  isLessonLearned,
  isLessonUnlocked,
  type LessonProgressState,
} from '@/domain/rules/LiteracyProgressRule'
import { useLiteracyStore } from '@/presentation/hooks/useLiteracyStore'
import { ROUTES, literacyLessonPath } from '@/shared/constants'

function statusText(state: LessonProgressState, litCount: number, masteredCount: number, total: number): string {
  if (state === 'locked') return '学完上一课才解锁'
  if (state === 'learning' && litCount < total) return `已点亮 ${litCount}/${total}`
  if (state === 'learning') return '识图中'
  if (state === 'done') return '已完成'
  return `已学完 · 已会 ${masteredCount}/${total}`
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

  return (
    <div
      className="flex flex-col"
      style={{
        paddingTop: 'calc(var(--safe-top, 0px) + 12px)',
        paddingBottom: 24,
        paddingLeft: 16,
        paddingRight: 16,
        gap: 16,
      }}
    >
      <div className="flex items-center" style={{ gap: 8 }}>
        <button
          type="button"
          aria-label="返回学习"
          onClick={() => navigate(ROUTES.LEARN)}
          style={{ width: 36, height: 36, border: 'none', background: 'none' }}
        >
          <ArrowLeft size={22} weight="bold" />
        </button>
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>识字</h1>
      </div>
      {!ready && (
        <p style={{ margin: 0, color: 'var(--color-text-sub)' }}>正在打开…</p>
      )}
      {ready && dueIds.length > 0 && (
        <button
          type="button"
          onClick={() => navigate(ROUTES.LITERACY_REVIEW)}
          className="bg-white rounded-clay shadow-clay text-left"
          style={{ padding: 16 }}
        >
          <span style={{ display: 'block', fontSize: 20, fontWeight: 700 }}>今日复习</span>
          <span style={{ display: 'block', marginTop: 4, color: 'var(--color-text-sub)' }}>
            {dueIds.length} 个字
          </span>
        </button>
      )}
      {ready && (
      <div className="flex flex-col" style={{ gap: 12 }}>
        {LITERACY_LESSONS.map((lesson, index) => {
          const ids = lessonCharacterIds(lesson)
          const unlocked = isLessonUnlocked(index, learnedFlags)
          const described = describeLesson(ids, progress, todayStart, unlocked)
          const body = (
            <>
              <span style={{ display: 'block', fontSize: 20, fontWeight: 700 }}>{lesson.title}</span>
              <span style={{ display: 'block', marginTop: 4, color: 'var(--color-text-sub)' }}>
                {statusText(described.state, described.litCount, described.masteredCount, described.total)}
              </span>
            </>
          )
          if (!unlocked) {
            return (
              <div
                key={lesson.id}
                className="bg-white rounded-clay shadow-clay text-left"
                style={{ padding: 16, opacity: 0.55 }}
              >
                {body}
              </div>
            )
          }
          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => navigate(literacyLessonPath(lesson.id))}
              className="bg-white rounded-clay shadow-clay text-left"
              style={{ padding: 16, cursor: 'pointer' }}
            >
              {body}
            </button>
          )
        })}
      </div>
      )}
    </div>
  )
}
