import { useEffect, useRef, useState } from 'react'

interface Stat {
  value: number
  suffix: string
  prefix?: string
  label: string
  accent: 'cyan' | 'gold' | 'green' | 'white'
  decimals?: number
}

const STATS: Stat[] = [
  { value: 98.6, suffix: '%', label: 'Calibration Accuracy (ISO/IEC 17025)', accent: 'cyan', decimals: 1 },
  { value: 260, suffix: 'ms', label: 'Voice AI Response Latency', accent: 'gold' },
  { value: 74, suffix: '%', label: 'Manual Effort Eliminated', accent: 'green' },
  { value: 14, suffix: '+', label: 'Industries Served Worldwide', accent: 'white' },
]

function useCountUp(target: number, decimals = 0, duration = 1800, enabled = false) {
  const [current, setCurrent] = useState(0)
  useEffect(() => {
    if (!enabled) return
    let start: number | null = null
    const step = (ts: number) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setCurrent(parseFloat((target * eased).toFixed(decimals)))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, decimals, duration, enabled])
  return current
}

function StatCard({ stat, enabled }: { stat: Stat; enabled: boolean }) {
  const count = useCountUp(stat.value, stat.decimals ?? 0, 1800, enabled)
  const accentColor = {
    cyan: '#3bc9db',
    gold: '#e7a300',
    green: '#10b981',
    white: '#f1f5f9',
  }[stat.accent]

  return (
    <div className="stats-bar__card">
      <div className="stats-bar__number" style={{ color: accentColor }}>
        {stat.prefix ?? ''}
        {stat.decimals ? count.toFixed(stat.decimals) : Math.floor(count)}
        {stat.suffix}
      </div>
      <p className="stats-bar__label">{stat.label}</p>
      <div className="stats-bar__underline" style={{ background: accentColor }} />
    </div>
  )
}

export function AnimatedStatsBar() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.3 },
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="stats-bar" aria-label="Amiro performance benchmarks">
      <div className="stats-bar__grid">
        {STATS.map((s) => (
          <StatCard key={s.label} stat={s} enabled={visible} />
        ))}
      </div>
    </div>
  )
}

