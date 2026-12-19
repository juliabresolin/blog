import type { SideProject } from '../content'

const POSITIONS = ['fan-left', 'fan-center', 'fan-right'] as const

export function SideProjectFan({ projects }: { projects: SideProject[] }) {
  return (
    <ul className="fan" aria-label="Projetos paralelos">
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
