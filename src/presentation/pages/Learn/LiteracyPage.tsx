import { useEffect, useRef, useState } from 'react'
import { buildChoices } from '@/domain/literacy/choiceOptions'
import {
  findOutdoorCharacter,
  OUTDOOR_CHARACTER_IDS,
} from '@/domain/literacy/outdoorLesson'
import type { LiteracyProgress } from '@/domain/literacy/types'
import { getTodayStart } from '@/domain/rules/DateUtils'
import { resolveQueue, type LiteracyPhase } from '@/domain/rules/LiteracyProgressRule'
import { useLiteracyStore } from '@/presentation/hooks/useLiteracyStore'
import ObjectIcon from './ObjectIcon'
import OutdoorScene from './OutdoorScene'
import { cancelSpeech, delay, speak } from './speak'

type SceneView = {
  kind: 'scene'
  activeId: string | null
  stage: 'idle' | 'reveal' | 'choose' | 'replay'
  options: string[]
}

type QuizView = {
  kind: 'quiz'
  phase: 'practice' | 'review'
  queue: string[]
  index: number
  options: string[]
  showCorrect: boolean
}

type View = { kind: 'loading' } | SceneView | QuizView

function viewFromProgress(progress: readonly LiteracyProgress[]): View {
  const next = resolveQueue(progress, getTodayStart(), OUTDOOR_CHARACTER_IDS)
  if (next.phase === 'scene') {
    return { kind: 'scene', activeId: null, stage: 'idle', options: [] }
  }
  const first = next.characterIds[0]
  if (first === undefined) {
    return { kind: 'scene', activeId: null, stage: 'idle', options: [] }
  }
  return {
    kind: 'quiz',
    phase: next.phase,
    queue: next.characterIds,
    index: 0,
    options: buildChoices(first, OUTDOOR_CHARACTER_IDS),
    showCorrect: false,
  }
}

function litIdsOf(progress: readonly LiteracyProgress[]): Set<string> {
  const ids = new Set<string>()
  for (const item of progress) {
    if (item.litAt !== null) ids.add(item.characterId)
  }
  return ids
}

export default function LiteracyPage() {
  const progress = useLiteracyStore((state) => state.progress)
  const load = useLiteracyStore((state) => state.load)
  const answerScene = useLiteracyStore((state) => state.answerScene)
  const answerQuiz = useLiteracyStore((state) => state.answerQuiz)
  const [view, setView] = useState<View>({ kind: 'loading' })
  const [busy, setBusy] = useState(false)
  const mounted = useRef(true)
  const tapGeneration = useRef(0)

  useEffect(() => {
    mounted.current = true
    let cancelled = false
    void (async () => {
      const list = await load()
      if (cancelled || !mounted.current) return
      setView(viewFromProgress(list))
    })()
    return () => {
      cancelled = true
      mounted.current = false
      cancelSpeech()
    }
  }, [load])

  useEffect(() => {
    if (view.kind !== 'quiz' || view.showCorrect) return
    const characterId = view.queue[view.index]
    if (characterId === undefined) return
    const character = findOutdoorCharacter(characterId)
    if (character === undefined) return
    void speak(character.prompt)
    return () => cancelSpeech()
  }, [view])

  const handleTap = async (characterId: string) => {
    if (view.kind !== 'scene') return
    const character = findOutdoorCharacter(characterId)
    if (character === undefined) return
    const lit = progress.some((item) => item.characterId === characterId && item.litAt !== null)
    const sameOpen = view.activeId === characterId && (view.stage === 'reveal' || view.stage === 'choose')
    if (sameOpen && !lit) {
      await speak(view.stage === 'choose' ? character.prompt : character.speech)
      return
    }
    const generation = ++tapGeneration.current
    if (lit) {
      setBusy(false)
      setView({ kind: 'scene', activeId: characterId, stage: 'replay', options: [] })
      await Promise.all([speak(character.speech), delay(900)])
      if (!mounted.current || tapGeneration.current !== generation) return
      setView({ kind: 'scene', activeId: null, stage: 'idle', options: [] })
      return
    }
    setBusy(true)
    setView({ kind: 'scene', activeId: characterId, stage: 'reveal', options: [] })
    await speak(character.speech)
    if (!mounted.current || tapGeneration.current !== generation) return
    setView({
      kind: 'scene',
      activeId: characterId,
      stage: 'choose',
      options: buildChoices(characterId, OUTDOOR_CHARACTER_IDS),
    })
    setBusy(false)
    await speak(character.prompt)
  }

  const handleScenePick = async (pickedId: string) => {
    if (view.kind !== 'scene' || view.stage !== 'choose' || view.activeId === null || busy) return
    const generation = tapGeneration.current
    setBusy(true)
    const characterId = view.activeId
    const result = await answerScene(characterId, pickedId)
    if (!mounted.current) return
    if (!result.correct) {
      setBusy(false)
      return
    }
    const character = findOutdoorCharacter(characterId)
    if (character !== undefined) await speak(character.glyph)
    if (!mounted.current) return
    if (tapGeneration.current !== generation) {
      const next = viewFromProgress(result.progress)
      if (next.kind === 'quiz') {
        tapGeneration.current += 1
        setView(next)
      }
      setBusy(false)
      return
    }
    setView(viewFromProgress(result.progress))
    setBusy(false)
  }

  const handleQuizPick = async (pickedId: string) => {
    if (view.kind !== 'quiz' || busy || view.showCorrect) return
    const characterId = view.queue[view.index]
    if (characterId === undefined) return
    setBusy(true)
    const phase: LiteracyPhase = view.phase
    const result = await answerQuiz(phase, characterId, pickedId)
    if (!mounted.current) return
    if (result.correct) {
      const character = findOutdoorCharacter(characterId)
      if (character !== undefined) await speak(character.glyph)
    } else {
      setView({ ...view, showCorrect: true })
      await delay(900)
    }
    if (!mounted.current) return
    const nextIndex = view.index + 1
    const nextId = view.queue[nextIndex]
    if (nextId === undefined) {
      setView(viewFromProgress(result.progress))
    } else {
      setView({
        kind: 'quiz',
        phase: view.phase,
        queue: view.queue,
        index: nextIndex,
        options: buildChoices(nextId, OUTDOOR_CHARACTER_IDS),
        showCorrect: false,
      })
    }
    setBusy(false)
  }

  if (view.kind === 'loading') {
    return (
      <div className="flex items-center justify-center h-full bg-bg">
        <span className="inline-block w-8 h-8 border-3 border-accent/30 border-t-accent rounded-full animate-spin" />
      </div>
    )
  }

  if (view.kind === 'quiz') {
    const characterId = view.queue[view.index]
    const character = characterId === undefined ? undefined : findOutdoorCharacter(characterId)
    return (
      <div
        className="flex flex-col h-full min-h-0 overflow-hidden bg-bg"
        style={{ padding: 'calc(var(--safe-top, 0px) + 16px) 12px 12px' }}
      >
        <div className="flex-1 min-h-0 flex items-center justify-center">
          <span style={{ fontSize: 120, lineHeight: 1, fontWeight: 700 }}>{character?.glyph}</span>
        </div>
        <div className="grid grid-cols-3 shrink-0" style={{ gap: 10 }}>
          {view.options.map((optionId) => {
            const correct = view.showCorrect && optionId === characterId
            return (
              <button
                key={optionId}
                type="button"
                aria-label={findOutdoorCharacter(optionId)?.glyph ?? optionId}
                disabled={busy || view.showCorrect}
                onClick={() => { void handleQuizPick(optionId) }}
                className="relative bg-white rounded-clay shadow-clay aspect-square w-full"
                style={{
                  border: correct ? '4px solid #7ECFC0' : '4px solid transparent',
                  opacity: view.showCorrect && !correct ? 0.4 : 1,
                }}
              >
                <span className="absolute" style={{ inset: 6 }}>
                  <ObjectIcon characterId={optionId} />
                </span>
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  const showGlyph = view.stage === 'reveal' || view.stage === 'replay'
  const active = view.activeId === null ? undefined : findOutdoorCharacter(view.activeId)

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden bg-bg">
      <div className="flex-1 min-h-0 relative">
        <OutdoorScene
          litIds={litIdsOf(progress)}
          activeId={view.activeId}
          onTap={(characterId) => { void handleTap(characterId) }}
        />
        {showGlyph && active !== undefined && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span
              className="bg-white rounded-clay shadow-float"
              style={{ fontSize: 96, lineHeight: 1, fontWeight: 700, padding: '8px 20px' }}
            >
              {active.glyph}
            </span>
          </div>
        )}
      </div>
      <div className="grid grid-cols-3 shrink-0" style={{ gap: 12, padding: 16, height: 120 }}>
        {view.stage === 'choose' && view.options.map((optionId) => {
          const option = findOutdoorCharacter(optionId)
          return (
            <button
              key={optionId}
              type="button"
              disabled={busy}
              onClick={() => { void handleScenePick(optionId) }}
              className="bg-white rounded-clay shadow-clay"
              style={{ height: '100%', fontSize: 48, fontWeight: 700 }}
            >
              {option?.glyph}
            </button>
          )
        })}
      </div>
    </div>
  )
}
