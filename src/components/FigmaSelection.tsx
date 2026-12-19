import { useEffect, useRef, useState, type ReactNode } from 'react'

// Seleção de camada de texto estilo Figma: contorno azul, alças nos cantos e as
// dimensões reais embaixo. Aparece no hover, só em telas com mouse (ver index.css).
export function FigmaSelection({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  // Começa vazio no build e no navegador (mesmo HTML) e é medido depois da hidratação.
  const [size, setSize] = useState<string | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => {
      const { width, height } = el.getBoundingClientRect()
      setSize(`${Math.round(width)} × ${Math.round(height)}`)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    // A largura muda quando a fonte termina de carregar.
    document.fonts?.ready.then(measure)
    return () => observer.disconnect()
  }, [])

  return (
    <span ref={ref} className="figma-sel">
      {children}
      <span className="figma-box" aria-hidden="true">
        <i className="tl" />
        <i className="tr" />
        <i className="bl" />
        <i className="br" />
        {size && <span className="figma-size">{size}</span>}
      </span>
    </span>
  )
}
