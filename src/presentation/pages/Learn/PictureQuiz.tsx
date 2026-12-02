import { findLiteracyCharacter } from '@/domain/literacy/lessons'
import LessonBackButton from './LessonBackButton'
import ObjectIcon from './ObjectIcon'

interface PictureQuizProps {
  glyph: string
  options: readonly string[]
  correctId: string | null
  busy: boolean
  onPick: (characterId: string) => void
  onBack: () => void
}

export default function PictureQuiz({ glyph, options, correctId, busy, onPick, onBack }: PictureQuizProps) {
  return (
    <div
      className="flex flex-col h-full min-h-0 overflow-hidden bg-bg"
      style={{ padding: 'calc(var(--safe-top, 0px) + 12px) 12px 12px' }}
    >
      <div className="shrink-0" style={{ marginBottom: 12 }}>
        <LessonBackButton onClick={onBack} />
      </div>
      <div className="flex-1 min-h-0 flex items-center justify-center">
        <span style={{ fontSize: 120, lineHeight: 1, fontWeight: 700 }}>{glyph}</span>
      </div>
      <div className="grid grid-cols-3 shrink-0" style={{ gap: 10 }}>
        {options.map((optionId) => {
          const correct = correctId === optionId
          return (
            <button
              key={optionId}
              type="button"
              aria-label={findLiteracyCharacter(optionId)?.glyph ?? optionId}
              disabled={busy || correctId !== null}
              onClick={() => { onPick(optionId) }}
              className="relative bg-white rounded-clay shadow-clay aspect-square w-full"
              style={{
                border: correct ? '4px solid #7ECFC0' : '4px solid transparent',
                opacity: correctId !== null && !correct ? 0.4 : 1,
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
