import { useEffect, useRef, useState, type CSSProperties } from 'react'

// Assinatura "Julia B." desenhada traço a traço, na ordem em que seria escrita.
// `t` é quanto o traço leva para ser desenhado e `at` quando ele começa (segundos,
// antes de aplicar SPEED).
// Os pontos (pingo do i, ponto final e olhos) só aparecem no momento certo.
// Multiplica todos os tempos: abaixo de 1 escreve mais rápido.
const SPEED = 0.75

type Stroke = { d: string; t: number; at: number }
type Dot = { cx: number; cy: number; r: number; at: number }

const STROKES: Stroke[] = [
  { at: 0, t: 0.5, d: 'M40 8 C 44 20, 46 34, 42 46 C 38 58, 26 62, 18 56 C 12 51, 14 44, 22 44' },
  {
    at: 0.6,
    t: 1.3,
    d: 'M52 40 C 54 50, 58 54, 62 48 C 64 44, 64 40, 63 38 C 64 46, 68 52, 72 46 C 76 40, 79 28, 80 20 C 81 14, 77 14, 77 22 C 77 34, 78 46, 82 50 C 85 52, 88 46, 89 40 C 89 46, 90 51, 94 50 C 98 48, 100 43, 99 40 C 96 36, 90 40, 91 46 C 92 51, 98 49, 101 41 C 101 47, 104 52, 114 45',
  },
  { at: 2.2, t: 0.25, d: 'M131 13 C 130 25, 129 38, 127 50' },
  { at: 2.5, t: 0.6, d: 'M126 17 C 137 9, 152 13, 146 24 C 143 29, 136 31, 131 30 C 144 28, 156 35, 149 45 C 144 52, 133 52, 125 47' },
]

const DOTS: Dot[] = [
  { cx: 89.5, cy: 33, r: 1.2, at: 2.0 }, // pingo do i, depois da palavra
  { cx: 158, cy: 48.5, r: 1.4, at: 3.15 }, // ponto do "B."
]

type Phase = 'static' | 'armed' | 'play'

export function Signature() {
  const ref = useRef<SVGSVGElement>(null)
  // Começa desenhada (build e sem JavaScript). No navegador ela é "apagada" e escrita
  // quando entra na tela; com movimento reduzido, fica parada.
  const [phase, setPhase] = useState<Phase>('static')

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return
    setPhase('armed')
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase('play')
          observer.disconnect()
        }
      },
      { threshold: 0.6 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const timing = (at: number, t = 0.15) =>
    ({ '--at': `${(at * SPEED).toFixed(2)}s`, '--t': `${(t * SPEED).toFixed(2)}s` }) as CSSProperties

  return (
    <svg
      ref={ref}
      role="img"
      aria-label="Assinatura: Julia B."
      className={`sig ${phase === 'static' ? '' : `sig-${phase}`}`}
      width="165"
      height="70"
      viewBox="0 0 165 70"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {STROKES.map((s) => (
        <path key={s.d} className="sig-stroke" d={s.d} pathLength={1} style={timing(s.at, s.t)} />
      ))}
      {DOTS.map((dot) => (
        <circle
          key={`${dot.cx}-${dot.cy}`}
          className="sig-dot"
          cx={dot.cx}
          cy={dot.cy}
          r={dot.r}
          fill="currentColor"
          stroke="none"
          style={timing(dot.at)}
        />
      ))}
    </svg>
  )
}
