// Sons de interface: cliques suaves gerados com Web Audio, sem arquivos de áudio.
//
// - O navegador só deixa tocar som depois de um clique ou tecla, então o AudioContext
//   é criado no primeiro gesto da pessoa. Antes disso, os sons de hover são ignorados.
// - Ligado por padrão; a escolha do botão de som fica salva em localStorage (STORAGE_KEY).
// - Tudo passa por um único listener no documento (ver listenForSounds), então nenhum
//   componente precisa saber de som.

const STORAGE_KEY = 'sons'
const HOVER_TARGETS = 'a, button'
const SELECT_TARGET = '.figma-sel'
const MIN_GAP_MS = 45 // intervalo mínimo entre dois sons de hover
// Volume geral: multiplica todos os sons. 1 era baixo demais; 2,8 fica uns 9 dB mais alto.
const VOLUME = 2.8

let ctx: AudioContext | null = null
let master: GainNode | null = null
let enabled = true
let lastHover = 0

export function soundsEnabled() {
  return enabled
}

export function setSoundsEnabled(on: boolean) {
  enabled = on
  try {
    if (on) localStorage.removeItem(STORAGE_KEY)
    else localStorage.setItem(STORAGE_KEY, 'off')
  } catch {
    // Navegação privada sem localStorage: vale só nesta visita.
  }
}

export function loadSoundPreference() {
  try {
    enabled = localStorage.getItem(STORAGE_KEY) !== 'off'
  } catch {
    enabled = true
  }
  return enabled
}

// Cria ou retoma o áudio. Só funciona dentro de um gesto (clique, toque ou tecla).
function unlock() {
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return
    ctx = new Ctor()
    master = ctx.createGain()
    master.gain.value = VOLUME
    master.connect(ctx.destination)
  }
  if (ctx.state === 'suspended') void ctx.resume()
}

function ready() {
  return enabled && ctx !== null && master !== null && ctx.state === 'running' && document.visibilityState === 'visible'
}

// Um "tique": seno curto que desce de tom, com ataque rápido e queda suave.
function tick(from: number, to: number, volume: number, duration: number, delay = 0) {
  if (!ctx || !master) return
  const t = ctx.currentTime + delay
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(from, t)
  osc.frequency.exponentialRampToValueAtTime(to, t + duration)
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(volume, t + 0.004)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + duration)
  osc.connect(gain).connect(master)
  osc.start(t)
  osc.stop(t + duration + 0.02)
}

// O "toque" do clique: um sopro curtinho de ruído filtrado, como uma tecla macia.
function tap(volume: number, freq: number, duration = 0.018) {
  if (!ctx || !master) return
  const t = ctx.currentTime
  const length = Math.ceil(ctx.sampleRate * duration)
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 2
  const src = ctx.createBufferSource()
  src.buffer = buffer
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = freq
  filter.Q.value = 1.2
  const gain = ctx.createGain()
  gain.gain.value = volume
  src.connect(filter).connect(gain).connect(master)
  src.start(t)
}

export const sounds = {
  // Passar o mouse num link ou botão.
  hover() {
    tick(1900, 1500, 0.022, 0.03)
  },
  // Clicar (ou Enter/Espaço) num link ou botão.
  press() {
    tap(0.18, 2600)
    tick(820, 520, 0.05, 0.05)
  },
  // Selecionar o nome (a seleção estilo Figma): dois tiques subindo.
  select() {
    tick(1300, 1200, 0.03, 0.035)
    tick(1750, 1650, 0.03, 0.045, 0.05)
  },
  // Ligar o som pelo botão do cabeçalho.
  on() {
    tick(880, 860, 0.04, 0.05)
    tick(1320, 1300, 0.04, 0.07, 0.06)
  },
}

function play(name: keyof typeof sounds) {
  if (ready()) sounds[name]()
  // O navegador pode pausar o áudio (aba em segundo plano, por exemplo). Depois do
  // primeiro gesto, retomar não precisa de outro clique.
  else if (enabled && ctx?.state === 'suspended' && document.visibilityState === 'visible') {
    void ctx.resume().then(() => ready() && sounds[name]())
  }
}

// Liga os sons às interações da página inteira. Devolve a função que desliga tudo.
export function listenForSounds() {
  const onGesture = () => unlock()

  const onPointerOver = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const target = e.target as Element | null
    const from = e.relatedTarget as Element | null
    const name = target?.closest(SELECT_TARGET)
    const link = target?.closest(HOVER_TARGETS)
    const el = name ?? link
    // Só ao entrar no elemento, não ao passar entre os filhos dele.
    if (!el || (from && el.contains(from))) return
    const now = performance.now()
    if (now - lastHover < MIN_GAP_MS) return
    lastHover = now
    play(name ? 'select' : 'hover')
  }

  const onPointerDown = (e: PointerEvent) => {
    unlock()
    if (e.button === 0 && (e.target as Element | null)?.closest(HOVER_TARGETS)) play('press')
  }

  const onKeyDown = (e: KeyboardEvent) => {
    unlock()
    if (e.repeat) return
    const el = document.activeElement
    if (!el?.matches(HOVER_TARGETS)) return
    if (e.key === 'Enter' || (e.key === ' ' && el.tagName === 'BUTTON')) play('press')
  }

  // Cada navegador aceita gestos diferentes para liberar o áudio (o Safari, por exemplo,
  // às vezes só o clique completo ou o fim do toque), então todos tentam.
  const GESTURES = ['pointerup', 'click', 'touchend', 'keyup'] as const

  document.addEventListener('pointerover', onPointerOver, { passive: true })
  document.addEventListener('pointerdown', onPointerDown, { passive: true, capture: true })
  document.addEventListener('keydown', onKeyDown, { capture: true })
  for (const type of GESTURES) document.addEventListener(type, onGesture, { passive: true, capture: true })

  return () => {
    document.removeEventListener('pointerover', onPointerOver)
    document.removeEventListener('pointerdown', onPointerDown, { capture: true })
    document.removeEventListener('keydown', onKeyDown, { capture: true })
    for (const type of GESTURES) document.removeEventListener(type, onGesture, { capture: true })
  }
}

// Toca um som agora, desbloqueando o áudio se preciso (usar dentro de um gesto).
export function playNow(name: keyof typeof sounds) {
  unlock()
  if (ready()) sounds[name]()
  else if (ctx && enabled) {
    // Logo após o resume() o contexto ainda pode estar "suspended" por um instante.
    void ctx.resume().then(() => ready() && sounds[name]())
  }
}
