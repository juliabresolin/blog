import { links, sideCaption, sideProjects, site } from './content'
import { greetingFor } from './greeting'
import { HandCircle, HandUnderline, Squiggle } from './components/Doodles'
import { ArrowUpRight, Mail } from './components/Icons'
import { FigmaSelection } from './components/FigmaSelection'
import { Signature } from './components/Signature'
import { SideProjectFan } from './components/SideProjectFan'
import { SoundToggle } from './components/SoundToggle'

export default function App() {
  const { salutation, day } = greetingFor(new Date())
  const mailto = `mailto:${site.email}`

  return (
    <div className="page">
      <div className="wrap">
        <header className="flex items-center justify-between pt-9">
          <a className="mono-link" href={links.github}>{site.handle}</a>
          <div className="flex items-center gap-2">
            <SoundToggle />
            <a className="mono-link pill" href={site.resumeUrl}>
              currículo <ArrowUpRight />
            </a>
          </div>
        </header>

        <main>
          <section className="hero" aria-labelledby="nome">
            <p className="greet">
              <Squiggle />
              <span>
                <span id="g-sal" suppressHydrationWarning>{salutation}</span>{' '}
                <b id="g-day" suppressHydrationWarning>{day}</b>!
              </span>
            </p>

            <h1 id="nome" className="name">
              Eu sou a <FigmaSelection>{site.name}</FigmaSelection>
            </h1>

            <p className="role">
              {site.role},{' '}
              <a className="status" href={mailto}>
                {site.status}
                <HandUnderline />
              </a>
            </p>

            <p className="lead">
              Construo interfaces para e-commerce: checkouts, programas de pontos e lojas que muita gente usa
              todos os dias. Me importo com <span className="em">performance</span>,{' '}
              <span className="em">acessibilidade</span> e com os detalhes que fazem uma tela complicada parecer
              simples.
            </p>

            <p className="lead soft">
              Quando não estou programando, estou jogando,{' '}
              <a className="live" href={links.twitch}>
                fazendo live
                <HandUnderline />
              </a> ou criando sites por diversão.
              <br />
              Quer conversar sobre algo ou apenas me dar um oi?
              <br />
              <a className="ask" href={mailto}>
                Fale comigo
                <HandCircle />
              </a>
              .
            </p>
          </section>

          <section className="side" aria-labelledby="lado">
            <h2 id="lado" className="side-title">Coisas que faço por fora</h2>
            <SideProjectFan projects={sideProjects} />
            <p className="caption">{sideCaption}</p>
          </section>
        </main>

        <div className="signature">
          <Signature />
        </div>

        <footer className="footer">
          <span className="copy" suppressHydrationWarning>© {new Date().getFullYear()} {site.name}</span>
          <nav aria-label="Redes" className="footer-links">
            <a href={links.linkedin}>LinkedIn</a>
            <a href={links.github}>GitHub</a>
            <a href={links.twitch}>Twitch</a>
            <a href={links.x}>X</a>
            <a href={mailto}>
              <Mail /> Me mande um e-mail
            </a>
          </nav>
        </footer>
      </div>
    </div>
  )
}
