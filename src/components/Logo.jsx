// The CodeWithJyoti mark: a "</>" code-bracket glyph in a gradient badge,
// paired with a wordmark that splits "Code" / "With" / "Jyoti" for emphasis.
// Colors are hardcoded (not CSS vars) so the mark stays correct wherever it's
// used or exported, independent of the site's stylesheet.

export function LogoMark({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="cwjGradient" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#cwjGradient)" />
      <path d="M16 12.5 L8.5 20 L16 27.5" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 12.5 L31.5 20 L24 27.5" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="22.5" y1="10.5" x2="17.5" y2="29.5" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

function Logo({ variant = 'dark', size = 34, showWordmark = true }) {
  const textColor = variant === 'light' ? '#ffffff' : '#18181b'
  const mutedColor = variant === 'light' ? 'rgba(255,255,255,0.65)' : '#8a8a92'

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
      <LogoMark size={size} />
      {showWordmark && (
        <span style={{ fontFamily: "'Fraunces', Georgia, serif", fontWeight: 700, fontSize: '1.3rem', letterSpacing: '-0.01em', whiteSpace: 'nowrap' }}>
          <span style={{ color: textColor }}>Code</span>
          <span style={{ color: mutedColor, fontWeight: 500 }}>With</span>
          <span style={{ background: 'linear-gradient(135deg, #7c3aed, #a855f7)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>Jyoti</span>
        </span>
      )}
    </span>
  )
}

export default Logo
