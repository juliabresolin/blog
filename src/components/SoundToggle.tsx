import { useEffect, useState } from 'react'
import { listenForSounds, loadSoundPreference, playNow, setSoundsEnabled } from '../sound'
import { SpeakerOff, SpeakerOn } from './Icons'

// Botão de som do cabeçalho. Também liga os sons da página inteira (ver src/sound.ts).
//
// Os sons vêm ligados. Até a primeira interação com a página, aparece ao lado do botão o
// aviso "desativar os sons", para quem não quer som saber onde desligar (só em telas com
// mouse, onde existem os sons de hover). Some no primeiro clique, toque ou tecla pressionada.
// Não depende da liberação do áudio: soltar a tecla do ⌘R já na página nova libera o áudio
// em alguns navegadores, e o aviso sumiria antes de aparecer.
export function SoundToggle() {
  // Começa "ligado" e sem aviso no build e no navegador (mesmo HTML); o resto entra depois.
  const [on, setOn] = useState(true)
  const [fresh, setFresh] = useState(false) // ninguém clicou, tocou ou digitou ainda

  useEffect(() => {
    setOn(loadSoundPreference())
    setFresh(true)
    const stopListening = listenForSounds()
    const dismiss = () => {
      setFresh(false)
      document.removeEventListener('pointerdown', dismiss, true)
      document.removeEventListener('keydown', dismiss, true)
    }
    document.addEventListener('pointerdown', dismiss, true)
    document.addEventListener('keydown', dismiss, true)
    return () => {
      stopListening()
      dismiss()
    }
  }, [])

  const toggle = () => {
    const next = !on
    setSoundsEnabled(next)
    setOn(next)
    if (next) playNow('on')
  }

  const hint = on && fresh

  return (
    <span className="sound">
      <span className={`sound-hint${hint ? ' sound-hint-show' : ''}`} aria-hidden="true">
        desativar os sons
      </span>
      <button
        type="button"
        className="sound-toggle"
        aria-pressed={on}
        aria-label="Sons do site"
        title={on ? 'Desativar sons' : 'Ativar sons'}
        onClick={toggle}
      >
        {on ? <SpeakerOn /> : <SpeakerOff />}
      </button>
    </span>
  )
}
