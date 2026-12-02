import { findOutdoorCharacter, OUTDOOR_HOTSPOTS } from '@/domain/literacy/outdoorLesson'

interface OutdoorSceneProps {
  litIds: ReadonlySet<string>
  activeId: string | null
  onTap: (characterId: string) => void
}

function objectOpacity(litIds: ReadonlySet<string>, characterId: string): number {
  return litIds.has(characterId) ? 1 : 0.62
}

export default function OutdoorScene({ litIds, activeId, onTap }: OutdoorSceneProps) {
  return (
    <div className="relative w-full h-full">
      <svg viewBox="0 0 100 148" className="w-full h-full" role="img" aria-label="户外">
        <defs>
          <linearGradient id="literacy-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFE4F3" />
            <stop offset="0.42" stopColor="#D9F4FF" />
            <stop offset="1" stopColor="#BFEAFF" />
          </linearGradient>
          <linearGradient id="literacy-meadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#D8F8B8" />
            <stop offset="1" stopColor="#8EE7A4" />
          </linearGradient>
          <radialGradient id="literacy-sun" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#FFF7C8" />
            <stop offset="0.62" stopColor="#FFD56A" />
            <stop offset="1" stopColor="#FFB15A" />
          </radialGradient>
          <linearGradient id="literacy-soil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F8D9A4" />
            <stop offset="1" stopColor="#E7B57A" />
          </linearGradient>
          <linearGradient id="literacy-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#C9F7FF" />
            <stop offset="1" stopColor="#6FD7EA" />
          </linearGradient>
        </defs>

        <rect width="100" height="78" fill="url(#literacy-sky)" />
        <path d="M0 66 C22 56 40 62 58 58 C76 54 88 60 100 56 V148 H0 Z" fill="url(#literacy-meadow)" />

        <g opacity={objectOpacity(litIds, 'ri')}>
          <circle cx="78" cy="17" r="11" fill="#FFE9A8" opacity="0.7" />
          <circle cx="78" cy="17" r="7.6" fill="url(#literacy-sun)" />
          <circle cx="76.2" cy="15.2" r="2.2" fill="#FFFBEA" opacity="0.85" />
        </g>

        <g opacity={objectOpacity(litIds, 'tian')}>
          <ellipse cx="16" cy="18" rx="7" ry="4.4" fill="#FFFFFF" />
          <ellipse cx="23" cy="15" rx="6.2" ry="4.6" fill="#FFFFFF" />
          <ellipse cx="30" cy="17.6" rx="6.4" ry="4" fill="#FFF7FC" />
          <ellipse cx="37" cy="14.6" rx="5.4" ry="3.8" fill="#FFFFFF" />
          <ellipse cx="44" cy="17" rx="4.6" ry="3.2" fill="#FFFFFF" />
        </g>

        <g opacity={objectOpacity(litIds, 'shan')}>
          <path d="M2 58 C12 58 16 40 32 38 C46 36 50 50 60 52 C66 44 76 36 90 40 C98 43 100 52 100 58 Z" fill="#F6C6E4" />
          <path d="M18 58 C28 58 32 46 46 44 C56 42 60 52 70 54 L78 50 C84 54 90 58 96 58 Z" fill="#DCC8FF" />
          <path d="M28 44 C32 40 36 40 38 44" fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
        </g>
        <path d="M0 57 C18 62 34 54 52 58 C70 62 84 54 100 58 V70 H0 Z" fill="#C9F6B4" />

        <g fill="#FFB7D5" opacity="0.95">
          <circle cx="28" cy="64" r="0.7" />
          <circle cx="34" cy="68" r="0.55" />
          <circle cx="66" cy="66" r="0.65" />
          <circle cx="92" cy="70" r="0.55" />
        </g>
        <g fill="#FFE08A">
          <circle cx="24" cy="70" r="0.45" />
          <circle cx="88" cy="76" r="0.5" />
        </g>

        <g opacity={objectOpacity(litIds, 'mu')}>
          <ellipse cx="16" cy="99" rx="7" ry="1.2" fill="#79D092" opacity="0.55" />
          <rect x="14.4" y="84" width="3.4" height="15" rx="1.5" fill="#E8B48C" />
          <ellipse cx="16" cy="80" rx="9.2" ry="8" fill="#8BE7A0" />
          <ellipse cx="11.2" cy="82" rx="5.6" ry="5" fill="#C6F7CF" />
          <ellipse cx="21" cy="81" rx="5.2" ry="4.8" fill="#5FCF84" />
          <circle cx="11.5" cy="75" r="1.15" fill="#FFB7D5" />
          <circle cx="18.6" cy="73.5" r="1" fill="#FFE08A" />
          <circle cx="16.2" cy="84" r="0.9" fill="#FF8FB8" />
        </g>

        <g opacity={objectOpacity(litIds, 'ren')}>
          <ellipse cx="49" cy="101.2" rx="6" ry="1.15" fill="#79D092" opacity="0.5" />
          <ellipse cx="49" cy="73.5" rx="6.2" ry="6.8" fill="#6A4636" />
          <circle cx="49" cy="74.5" r="4.5" fill="#FFD8C2" />
          <path d="M43.4 73.6 Q49 68.6 54.6 73.6 Q52 71.2 49 71.4 Q46 71.2 43.4 73.6" fill="#6A4636" />
          <circle cx="54.4" cy="71.2" r="1.25" fill="#FF8FB8" />
          <circle cx="47.3" cy="74.5" r="0.55" fill="#6A4636" />
          <circle cx="50.7" cy="74.5" r="0.55" fill="#6A4636" />
          <path d="M48.2 76.2 Q49 76.9 49.8 76.2" fill="none" stroke="#E8A090" strokeWidth="0.35" strokeLinecap="round" />
          <ellipse cx="46.2" cy="76.1" rx="0.8" ry="0.42" fill="#FFB3C7" />
          <ellipse cx="51.8" cy="76.1" rx="0.8" ry="0.42" fill="#FFB3C7" />
          <path d="M49 79.2 L44.2 94.2 Q49 96.6 53.8 94.2 Z" fill="#FF8FB8" />
          <path d="M46.2 80.4 H51.8 L52.2 83 H45.8 Z" fill="#FFD4E6" />
          <path d="M47.3 94.2 V100.2 M50.7 94.2 V100.2" stroke="#FFD8C2" strokeWidth="1.25" strokeLinecap="round" />
          <ellipse cx="47.3" cy="100.6" rx="1.45" ry="0.65" fill="#FF6B9A" />
          <ellipse cx="50.7" cy="100.6" rx="1.45" ry="0.65" fill="#FF6B9A" />
        </g>

        <g opacity={objectOpacity(litIds, 'huo')}>
          <ellipse cx="82" cy="96.2" rx="6.2" ry="1.5" fill="#F3D2A4" />
          <rect x="76.6" y="94.2" width="10.8" height="1.5" rx="0.7" fill="#E0A06A" transform="rotate(-8 82 95)" />
          <rect x="76.8" y="94.6" width="10.4" height="1.4" rx="0.7" fill="#C9845A" transform="rotate(10 82 95)" />
          <path d="M82 78 C80.2 84 76.8 86 77.6 90.5 C78.4 95 80.6 97 82 97 C85.2 97 88 93.6 87.4 88.4 C86.8 85 84.6 83.4 83.6 80.2 C83 82.2 82.6 83 82 78 Z" fill="#FF8A6A" />
          <path d="M82 83.5 C81.2 87 79.6 88.2 80 91.2 C80.6 94 81.6 95 82 95 C83.6 95 85 93 84.8 90 C84.6 88 83.4 87 82.8 85 C82.6 86.2 82.4 86.6 82 83.5 Z" fill="#FFE7A0" />
        </g>

        <g opacity={objectOpacity(litIds, 'shui')}>
          <path d="M10 117 C18 108 34 107 48 112 C60 117 72 109 90 112 C92 118 78 125 48 125 C18 125 8 120 10 117 Z" fill="#B7F3C4" />
          <path d="M16 117 C24 111 36 110 48 114 C58 118 70 112 84 114 C88 117 80 122 48 122 C20 122 14 119 16 117 Z" fill="#9AEAF6" />
          <path d="M22 114 Q34 111 44 114" fill="none" stroke="#FFFFFF" strokeWidth="0.8" strokeLinecap="round" opacity="0.9" />
          <path d="M58 115 Q68 112 78 115" fill="none" stroke="#FFFFFF" strokeWidth="0.7" strokeLinecap="round" opacity="0.85" />
          <circle cx="36" cy="116" r="0.7" fill="#FFFFFF" />
        </g>

        <g opacity={objectOpacity(litIds, 'tu')}>
          <path d="M0 134 Q25 128 50 133 T100 132 V148 H0 Z" fill="url(#literacy-soil)" />
          <ellipse cx="22" cy="140" rx="1.3" ry="0.7" fill="#F4C98A" />
          <ellipse cx="70" cy="142" rx="1.6" ry="0.8" fill="#E8B56E" />
          <ellipse cx="48" cy="144" rx="1" ry="0.55" fill="#F8E0B4" />
        </g>

        {OUTDOOR_HOTSPOTS.map((spot) => (
          <rect
            key={spot.characterId}
            x={spot.x}
            y={spot.y}
            width={spot.w}
            height={spot.h}
            fill="transparent"
            stroke={activeId === spot.characterId ? '#FF8FB8' : 'transparent'}
            strokeWidth={0.8}
            rx={3}
            role="button"
            aria-label={findOutdoorCharacter(spot.characterId)?.glyph ?? spot.characterId}
            style={{ cursor: 'pointer' }}
            onClick={() => {
              onTap(spot.characterId)
            }}
          />
        ))}
      </svg>
    </div>
  )
}
