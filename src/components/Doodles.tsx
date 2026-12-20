// Traços "feitos à mão": rabisco da saudação, círculo do "Fale comigo" e
// risco sob o status e o "fazendo live". A assinatura animada fica em Signature.tsx.
// O pathLength={1} deixa o CSS desenhar cada traço na entrada (ver "Entrada" em index.css).

export function Squiggle() {
  return (
    <svg
      aria-hidden="true"
      className="squiggle"
      width="132"
      height="18"
      viewBox="0 0 132 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    >
      <path pathLength={1} d="M2 12 C 10 2, 16 2, 22 11 S 34 18, 40 9 S 52 1, 58 10 S 70 18, 76 9 S 88 1, 94 10 S 106 17, 112 9 S 124 3, 130 8" />
      <path
        pathLength={1}
        d="M6 15 C 14 8, 20 8, 26 14 S 38 18, 44 12 S 56 7, 62 13 S 74 18, 80 12 S 92 7, 98 13 S 110 17, 118 11"
        opacity=".55"
      />
    </svg>
  )
}

export function HandCircle() {
  return (
    <svg
      aria-hidden="true"
      className="hand-circle"
      viewBox="0 0 120 44"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    >
      <path pathLength={1} d="M70 5 C 40 2, 8 8, 5 22 C 2 36, 42 42, 72 39 C 102 36, 118 28, 115 17 C 112 6, 84 2, 52 6" />
    </svg>
  )
}

export function HandUnderline() {
  return (
    <svg
      aria-hidden="true"
      className="hand-underline"
      viewBox="0 0 200 10"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    >
      {/* Um risco só, subindo de leve no fim, como uma caneta passada rápido. */}
      <path pathLength={1} d="M2 6.2 C 22 7.6, 48 4.4, 82 5.6 S 140 7.4, 168 4.8 S 192 2.6, 198 3.6" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
