interface ObjectIconProps {
  characterId: string
}

export default function ObjectIcon({ characterId }: ObjectIconProps) {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%" style={{ display: 'block' }} aria-hidden="true">
      {characterId === 'ri' && (
        <g transform="translate(32 32) scale(1.35) translate(-32 -32)">
          <circle cx="32" cy="32" r="18" fill="#FFE9A8" opacity="0.7" />
          <circle cx="32" cy="32" r="12" fill="#FFD56A" />
          <circle cx="32" cy="32" r="7" fill="#FFF6C4" />
        </g>
      )}
      {characterId === 'shan' && (
        <g transform="translate(32 36) scale(1.08) translate(-32 -36)">
          <path d="M4 50 C14 50 16 22 32 20 C46 18 48 38 60 50 Z" fill="#F6C6E4" />
          <path d="M18 50 C26 50 30 30 44 28 C54 26 56 42 62 50 Z" fill="#DCC8FF" />
        </g>
      )}
      {characterId === 'shui' && (
        <g transform="translate(32 38) scale(1.08) translate(-32 -38)">
          <path d="M6 38 C14 26 28 26 36 34 C46 44 54 28 60 32 C60 48 14 52 6 44 Z" fill="#B7F3C4" />
          <path d="M12 38 C18 30 28 30 36 36 C44 42 52 32 58 36 C58 46 16 48 12 42 Z" fill="#9AEAF6" />
          <path d="M20 36 Q28 33 36 36" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {characterId === 'ren' && (
        <g transform="translate(32 34) scale(1.12) translate(-32 -34)">
          <ellipse cx="32" cy="16" rx="8" ry="9" fill="#6A4636" />
          <circle cx="32" cy="18" r="6.2" fill="#FFD8C2" />
          <path d="M24 17 Q32 11 40 17 Q36 14 32 14.2 Q28 14 24 17" fill="#6A4636" />
          <circle cx="39" cy="14" r="1.8" fill="#FF8FB8" />
          <path d="M32 25 L24 46 Q32 50 40 46 Z" fill="#FF8FB8" />
          <path d="M28 48 V56 M36 48 V56" stroke="#FFD8C2" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="28" cy="57" rx="3" ry="1.4" fill="#FF6B9A" />
          <ellipse cx="36" cy="57" rx="3" ry="1.4" fill="#FF6B9A" />
        </g>
      )}
      {characterId === 'mu' && (
        <g transform="translate(32 34) scale(1.35) translate(-32 -34)">
          <rect x="29" y="36" width="6" height="18" rx="3" fill="#E8B48C" />
          <ellipse cx="32" cy="28" rx="14" ry="12" fill="#8BE7A0" />
          <ellipse cx="24" cy="30" rx="8" ry="7" fill="#C6F7CF" />
          <circle cx="24" cy="22" r="2" fill="#FFB7D5" />
          <circle cx="36" cy="20" r="1.8" fill="#FFE08A" />
        </g>
      )}
      {characterId === 'huo' && (
        <g transform="translate(32 34) scale(1.18) translate(-32 -34)">
          <ellipse cx="32" cy="52" rx="12" ry="3" fill="#F3D2A4" />
          <path d="M32 10 C28 24 18 28 20 40 C22 52 28 56 32 56 C40 56 48 46 46 34 C44 26 38 24 36 16 C34 22 34 24 32 10 Z" fill="#FF8A6A" />
          <path d="M32 24 C30 32 26 34 27 42 C28 48 30 50 32 50 C36 50 40 44 39 36 C38 32 35 30 34 26 C33 28 33 30 32 24 Z" fill="#FFE7A0" />
        </g>
      )}
      {characterId === 'tu' && (
        <>
          <path d="M2 34 Q32 6 62 34 V58 H2 Z" fill="#F8D9A4" />
          <path d="M2 34 Q32 20 62 34" fill="none" stroke="#E8B56E" strokeWidth="2" />
          <ellipse cx="22" cy="44" rx="3.2" ry="1.7" fill="#E8B56E" />
          <ellipse cx="42" cy="48" rx="2.4" ry="1.4" fill="#F4C98A" />
        </>
      )}
      {characterId === 'tian' && (
        <>
          <rect width="64" height="64" rx="14" fill="#D9F4FF" />
          <ellipse cx="22" cy="36" rx="16" ry="11" fill="#FFFFFF" />
          <ellipse cx="40" cy="30" rx="15" ry="10" fill="#FFF6FC" />
          <ellipse cx="48" cy="40" rx="10" ry="7" fill="#FFFFFF" />
        </>
      )}
    </svg>
  )
}
