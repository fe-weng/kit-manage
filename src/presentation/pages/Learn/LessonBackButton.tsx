import { ArrowLeft } from '@phosphor-icons/react'

interface LessonBackButtonProps {
  onClick: () => void
}

export default function LessonBackButton({ onClick }: LessonBackButtonProps) {
  return (
    <button
      type="button"
      aria-label="返回识字"
      onClick={onClick}
      className="inline-flex items-center bg-white rounded-clay shadow-clay"
      style={{
        minHeight: 48,
        padding: '0 18px',
        gap: 8,
        border: 'none',
        color: '#4A4A4A',
        cursor: 'pointer',
      }}
    >
      <ArrowLeft size={24} weight="bold" color="#FF9BB0" />
      <span style={{ fontSize: 18, fontWeight: 700, lineHeight: 1 }}>返回</span>
    </button>
  )
}
