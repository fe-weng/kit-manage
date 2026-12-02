import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { buildChoices } from '@/domain/literacy/choiceOptions'
import {
  LITERACY_LESSONS,
  findLiteracyCharacter,
  lessonCharacterIds,
  lessonOfCharacter,
} from '@/domain/literacy/lessons'
import type { LiteracyProgress } from '@/domain/literacy/types'
import { getTodayStart } from '@/domain/rules/DateUtils'
import { dueCharacterIds } from '@/domain/rules/LiteracyProgressRule'
import { useLiteracyStore } from '@/presentation/hooks/useLiteracyStore'
import { ROUTES } from '@/shared/constants'
import PictureQuiz from './PictureQuiz'
import { cancelSpeech, delay, speak } from './speak'

interface ReviewView {
  queue: string[]
  index: number
  options: string[]
  showCorrect: boolean
}

function reviewFromProgress(progress: readonly LiteracyProgress[]): ReviewView | null {
  const queue = dueCharacterIds(
    LITERACY_LESSONS.map((lesson) => ({ characterIds: lessonCharacterIds(lesson) })),
    progress,
    getTodayStart(),
  )
  const first = queue[0]
  if (first === undefined) return null
  const lesson = lessonOfCharacter(first)
  const pool = lesson === undefined ? queue : lessonCharacterIds(lesson)
  return { queue, index: 0, options: buildChoices(first, pool), showCorrect: false }
}

export default function LiteracyReviewPage() {
  const navigate = useNavigate()
  const load = useLiteracyStore((state) => state.load)
  const answerQuiz = useLiteracyStore((state) => state.answerQuiz)
  const [view, setView] = useState<ReviewView | null | 'loading'>('loading')
  const [busy, setBusy] = useState(false)
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    let cancelled = false
    void (async () => {
      const list = await load()
      if (cancelled || !mounted.current) return
      const next = reviewFromProgress(list)
      if (next === null) {
        navigate(ROUTES.LITERACY, { replace: true })
        return
      }
      setView(next)
    })()
    return () => {
      cancelled = true
      mounted.current = false
      cancelSpeech()
    }
  }, [load, navigate])

  useEffect(() => {
    if (view === 'loading' || view === null || view.showCorrect) return
    const characterId = view.queue[view.index]
    if (characterId === undefined) return
    const character = findLiteracyCharacter(characterId)
    if (character === undefined) return
    void speak(character.prompt)
    return () => cancelSpeech()
  }, [view])

  const leave = () => {
    navigate(ROUTES.LITERACY)
  }

  const handlePick = async (pickedId: string) => {
    if (view === 'loading' || view === null || busy || view.showCorrect) return
    const characterId = view.queue[view.index]
    if (characterId === undefined) return
    setBusy(true)
    const result = await answerQuiz('review', characterId, pickedId)
    if (!mounted.current) return
    if (result.correct) {
      const character = findLiteracyCharacter(characterId)
      if (character !== undefined) await speak(character.glyph)
    } else {
      setView({ ...view, showCorrect: true })
      await delay(900)
    }
    if (!mounted.current) return
    const nextIndex = view.index + 1
    const nextId = view.queue[nextIndex]
    if (nextId === undefined) {
      navigate(ROUTES.LITERACY, { replace: true })
      return
    }
    const lesson = lessonOfCharacter(nextId)
    const pool = lesson === undefined ? view.queue : lessonCharacterIds(lesson)
    setView({
      queue: view.queue,
      index: nextIndex,
      options: buildChoices(nextId, pool),
      showCorrect: false,
    })
    setBusy(false)
  }

  if (view === 'loading' || view === null) {
    return (
      <div className="flex items-center justify-center h-full bg-bg">
        <span className="inline-block w-8 h-8 border-3 border-accent/30 border-t-accent rounded-full animate-spin" />
      </div>
    )
  }

  const characterId = view.queue[view.index]
  const character = characterId === undefined ? undefined : findLiteracyCharacter(characterId)

  return (
    <PictureQuiz
      glyph={character?.glyph ?? ''}
      options={view.options}
      correctId={view.showCorrect ? characterId ?? null : null}
      busy={busy}
      onPick={(id) => { void handlePick(id) }}
      onBack={leave}
    />
  )
}
