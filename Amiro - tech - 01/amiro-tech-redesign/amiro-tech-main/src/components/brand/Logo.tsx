import { useId } from 'react'

type LogoProps = {
  /** "dark" ink for light backgrounds, "light" ink for dark backgrounds */
  tone?: 'dark' | 'light'
  /** Show only the symbol */
  markOnly?: boolean
  className?: string
}

/** The golden triangle "A" mark — exact match of the uploaded Amiro Tech Solutions logo */
export function LogoMark({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 48 48">
      <defs>
        {/* Subtle inner glow to give depth to the amber mark */}
        <filter id={`${id}-glow`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {/* Outer triangle — golden/amber fill matching the logo */}
      <polygon
        points="24,6 44,42 4,42"
        fill="#F5B301"
        filter={`url(#${id}-glow)`}
      />
      {/* Inner cutout — dark triangle creating the "A" letterform */}
      <polygon
        points="24,16 36,38 12,38"
        fill="#1a1f2e"
      />
      {/* Crossbar — the horizontal bar of the "A" */}
      <rect x="16" y="31" width="16" height="3.5" fill="#F5B301" rx="1" />
    </svg>
  )
}

export function Logo({ tone = 'dark', markOnly = false, className }: LogoProps) {
  return (
    <span className={['logo', `logo--${tone}`, className].filter(Boolean).join(' ')}>
      <LogoMark className="logo__mark" />
      {markOnly ? <span className="sr-only">Amiro Tech Solutions</span> : (
        <span className="logo__text">
          <span className="logo__name">Amiro<span className="logo__name-tech"> Tech</span></span>
          <span className="logo__tag">Solutions</span>
        </span>
      )}
    </span>
  )
}
