import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, AlertCircle } from 'lucide-react'

export default function ProjectInfo({ project }) {
  return (
    <section className="mt-8 md:mt-10">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              {project.title}
            </h2>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs md:text-sm font-medium border transition"
              style={{
                color: project.accent,
                borderColor: `${project.accent}55`,
                background: `${project.accent}10`,
              }}
            >
              Visitar projeto
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            {project.hasColdStart && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] md:text-xs text-amber-200 border border-amber-400/30 bg-amber-400/10">
                <AlertCircle className="w-3 h-3" />
                pode demorar a abrir (cold-start)
              </span>
            )}
          </div>

          <p className="text-slate-300 leading-relaxed text-base md:text-lg max-w-3xl">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-md text-xs font-mono bg-ink-700/60 border border-white/5 text-slate-300"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
