import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ExternalLink, Pause, Play } from 'lucide-react'
import { SLIDE_DURATION_MS } from '../data/projects'

/**
 * Carrossel client-side de projetos.
 * - Auto-rotate a cada 45s (configurável via SLIDE_DURATION_MS).
 * - Barra de progresso sincronizada com o tempo.
 * - Click na imagem abre o site do projeto em nova aba.
 * - Navegação manual: setas, dots, teclado (← →) e pause/play.
 */
export default function Carousel({ projects, activeIndex, setActiveIndex }) {
  const [paused, setPaused] = useState(false)
  const [progress, setProgress] = useState(0) // 0..1

  // Timestamp em que o slide atual "começou", ajustado para descontar pausas.
  // elapsed = performance.now() - slideStartTsRef.current.
  const slideStartTsRef = useRef(performance.now())
  // Quando o usuário pausou (timestamp). null quando rodando.
  const pauseStartTsRef = useRef(null)

  const project = projects[activeIndex]

  const next = useCallback(() => {
    setActiveIndex((i) => (i + 1) % projects.length)
  }, [projects.length, setActiveIndex])

  const prev = useCallback(() => {
    setActiveIndex((i) => (i - 1 + projects.length) % projects.length)
  }, [projects.length, setActiveIndex])

  const goTo = useCallback(
    (idx) => {
      setActiveIndex(idx)
    },
    [setActiveIndex],
  )

  // Ao trocar de slide, reseta o relógio. Se estava pausado, mantém pausado
  // (marca pausa novamente para que o novo slide também fique parado em 0).
  useEffect(() => {
    slideStartTsRef.current = performance.now()
    pauseStartTsRef.current = paused ? performance.now() : null
    setProgress(0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex])

  // Driver único do auto-rotate (rAF). Reage a paused/activeIndex/next.
  useEffect(() => {
    // Pausado: marca o instante (uma única vez) e não roda o tick.
    if (paused) {
      if (pauseStartTsRef.current === null) {
        pauseStartTsRef.current = performance.now()
      }
      return
    }

    // Saindo de pause: desloca o início do slide para "comer" o tempo parado.
    if (pauseStartTsRef.current !== null) {
      const pauseDuration = performance.now() - pauseStartTsRef.current
      slideStartTsRef.current += pauseDuration
      pauseStartTsRef.current = null
    }

    let rafId = 0
    let cancelled = false

    const tick = (now) => {
      if (cancelled) return
      const elapsed = now - slideStartTsRef.current
      const p = Math.min(Math.max(elapsed / SLIDE_DURATION_MS, 0), 1)
      setProgress(p)
      if (p >= 1) {
        next()
        return
      }
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
    }
  }, [paused, activeIndex, next])

  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState !== 'visible') return
      if (paused) return
      const elapsed = performance.now() - slideStartTsRef.current
      if (elapsed >= SLIDE_DURATION_MS) {
        slideStartTsRef.current = performance.now()
        setProgress(0)
        next()
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [paused, next])

  const togglePause = useCallback(() => setPaused((p) => !p), [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
      else if (e.key === ' ') {
        e.preventDefault()
        setPaused((p) => !p)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prev, next])

  const secondsLeft = Math.max(0, Math.ceil((1 - progress) * (SLIDE_DURATION_MS / 1000)))

  return (
    <div className="w-full">
      <div
        className="relative group rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/40 aspect-[2/1]"
        style={{
          background: `linear-gradient(135deg, ${project.accent}22, #11131c 60%)`,
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.a
            key={project.id}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="carousel-slide absolute inset-0 block focus:outline-none"
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            aria-label={`Abrir ${project.title} em nova aba`}
          >
            <div
              className="absolute inset-0 z-0 flex items-center justify-center text-center px-8 pointer-events-none"
              style={{
                background: `linear-gradient(135deg, ${project.accent}22, transparent 60%), linear-gradient(315deg, ${project.accent}18, transparent 60%)`,
              }}
              aria-hidden="true"
            >
              <div className="opacity-90">
                <div
                  className="mx-auto w-14 h-14 rounded-2xl mb-4 shadow-lg"
                  style={{ background: project.accent }}
                />
                <div className="text-2xl md:text-3xl font-semibold text-white/90">
                  {project.title}
                </div>
                <div className="mt-2 text-sm text-white/60 font-mono">
                  clique para abrir o projeto ↗
                </div>
              </div>
            </div>

            <img
              src={project.image}
              alt={`Captura de tela do projeto ${project.title}`}
              className="absolute inset-0 z-10 w-full h-full object-cover object-top"
              loading="eager"
              draggable="false"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />

            <div className="absolute inset-0 z-20 bg-gradient-to-t from-ink-900/80 via-ink-900/0 to-ink-900/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-5 pointer-events-none">
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 backdrop-blur text-sm text-white border border-white/20">
                <ExternalLink className="w-4 h-4" />
                Abrir projeto
              </div>
            </div>
          </motion.a>
        </AnimatePresence>

        {/* Setas */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            prev()
          }}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 md:w-11 md:h-11 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur border border-white/10 text-white flex items-center justify-center transition opacity-70 hover:opacity-100"
          aria-label="Projeto anterior"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation()
            next()
          }}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 md:w-11 md:h-11 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur border border-white/10 text-white flex items-center justify-center transition opacity-70 hover:opacity-100"
          aria-label="Próximo projeto"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5">
          <div
            className="h-full transition-[width] duration-100 ease-linear"
            style={{
              width: `${progress * 100}%`,
              background: `linear-gradient(90deg, ${project.accent}, #ffffffaa)`,
            }}
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4 px-1">
        <div className="flex items-center gap-2" role="tablist" aria-label="Selecionar projeto">
          {projects.map((p, idx) => {
            const active = idx === activeIndex
            return (
              <button
                key={p.id}
                role="tab"
                aria-selected={active}
                aria-label={`Ir para ${p.title}`}
                onClick={() => goTo(idx)}
                className={`relative h-2 rounded-full transition-all duration-300 ${
                  active ? 'w-10 bg-white/80' : 'w-2 bg-white/25 hover:bg-white/50'
                }`}
              />
            )
          })}
        </div>

        <div className="flex items-center gap-3 text-xs md:text-sm text-slate-400">
          <span className="font-mono tabular-nums" aria-live="polite">
            próximo em {secondsLeft}s
          </span>
          <button
            onClick={togglePause}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-ink-700/60 hover:bg-ink-600 border border-white/10 text-slate-200 transition"
            aria-label={paused ? 'Retomar carrossel' : 'Pausar carrossel'}
          >
            {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{paused ? 'Retomar' : 'Pausar'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
