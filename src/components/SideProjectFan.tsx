import { useEffect, useRef, useState } from 'react'
import type { SideProject } from '../content'

const POSITIONS = ['fan-left', 'fan-center', 'fan-right'] as const

// Os cartões são "distribuídos" (saem de trás do cartão do meio e abrem em leque) quando
// o leque entra na tela. Antes disso ficam escondidos pelo CSS (html.js .fan), e sem
// JavaScript aparecem direto.
export function SideProjectFan({ projects }: { projects: SideProject[] }) {
  const ref = useRef<HTMLUListElement>(null)
  const [dealt, setDealt] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setDealt(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDealt(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <ul ref={ref} className={`fan${dealt ? ' fan-dealt' : ''}`} aria-label="Projetos paralelos">
      {projects.slice(0, 3).map((p, i) => {
        const inner = p.image ? (
          <img src={p.image} alt={p.name} loading="lazy" decoding="async" />
        ) : (
          <span className="fan-placeholder">{p.name}</span>
        )
        return (
          <li
            key={p.name}
            className={`fan-card ${POSITIONS[i]}`}
            style={{ background: `linear-gradient(160deg, ${p.tint}30, #1A1830 70%)` }}
          >
            {p.href ? (
              <a href={p.href} aria-label={p.name}>
                {inner}
              </a>
            ) : (
              inner
            )}
          </li>
        )
      })}
    </ul>
  )
}
