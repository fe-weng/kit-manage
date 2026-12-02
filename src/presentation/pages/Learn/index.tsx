import { useNavigate } from 'react-router-dom'
import { PaintBrush } from '@phosphor-icons/react'
import { ROUTES } from '@/shared/constants'

export default function LearnPage() {
  const navigate = useNavigate()

  return (
    <div
      className="flex flex-col"
      style={{
        paddingTop: 'calc(var(--safe-top, 0px) + 16px)',
        paddingBottom: 24,
        paddingLeft: 16,
        paddingRight: 16,
        gap: 16,
      }}
    >
      <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>学习</h1>
      <button
        type="button"
        onClick={() => navigate(ROUTES.LITERACY)}
        className="bg-white rounded-clay shadow-clay text-left"
        style={{ minHeight: 180, padding: 16 }}
      >
        <svg viewBox="0 0 100 64" width="100%" height="110" aria-hidden="true">
          <defs>
            <linearGradient id="learn-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFE4F3" />
              <stop offset="1" stopColor="#C9F1FF" />
            </linearGradient>
          </defs>
          <rect width="100" height="64" rx="12" fill="url(#learn-sky)" />
          <path d="M0 40 C24 32 48 38 100 34 V64 H0 Z" fill="#B6F2C0" />
          <path d="M8 40 C18 40 22 24 36 22 C48 20 52 34 64 36 C72 28 82 24 96 30 V40 Z" fill="#F6C6E4" />
          <circle cx="78" cy="16" r="7" fill="#FFD56A" />
          <ellipse cx="22" cy="16" rx="8" ry="4" fill="#FFFFFF" />
          <ellipse cx="30" cy="14" rx="6" ry="3.4" fill="#FFF6FC" />
          <path d="M14 50 C24 46 36 46 46 50 C56 54 70 48 88 50 C88 56 20 58 14 54 Z" fill="#8FE7F2" />
        </svg>
        <span style={{ display: 'block', marginTop: 8, fontSize: 22, fontWeight: 700 }}>识字</span>
      </button>
      <button
        type="button"
        onClick={() => navigate(ROUTES.COLORING)}
        className="bg-white rounded-clay shadow-clay text-left flex flex-col"
        style={{ minHeight: 180, padding: 16 }}
      >
        <span className="flex-1 flex items-center">
          <PaintBrush size={72} weight="duotone" color="#FF9BB0" />
        </span>
        <span style={{ fontSize: 22, fontWeight: 700 }}>涂色</span>
      </button>
    </div>
  )
}
