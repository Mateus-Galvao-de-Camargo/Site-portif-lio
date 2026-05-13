import { Github, Linkedin, Mail } from 'lucide-react'

export default function Header() {
  return (
    <header className="w-full px-6 md:px-10 pt-8 md:pt-10 pb-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div
          className="group relative w-10 h-10 rounded-xl overflow-hidden shadow-lg shadow-accent-500/20 ring-1 ring-white/10"
          aria-label="Foto de Mateus Galvão de Camargo"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent-500 to-purple-500 flex items-center justify-center font-bold text-white">
            M
          </div>
          <img
            src="/img/avatar.jpg"
            alt="Mateus Galvão de Camargo"
            className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ease-out group-hover:opacity-0"
            draggable="false"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
          />
        </div>
        <div>
          <h1 className="text-lg md:text-xl font-semibold tracking-tight">
            Mateus Galvão de Camargo
          </h1>
          <p className="text-xs md:text-sm text-slate-400">
            Desenvolvedor fullstack
          </p>
        </div>
      </div>

      <nav className="flex items-center gap-2 md:gap-3">
        <a
          href="mailto:mateus.galvao.camargo.contato@gmail.com"
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-ink-700/60 hover:bg-ink-600 transition text-sm text-slate-200 border border-white/5"
          aria-label="Enviar e-mail"
        >
          <Mail className="w-4 h-4" />
          <span className="hidden sm:inline">Contato</span>
        </a>
        <a
          href="https://github.com/Mateus-Galvao-de-Camargo"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-ink-700/60 hover:bg-ink-600 transition text-sm text-slate-200 border border-white/5"
          aria-label="Abrir GitHub"
        >
          <Github className="w-4 h-4" />
          <span className="hidden sm:inline">GitHub</span>
        </a>
        <a
          href="https://www.linkedin.com/in/mateus-galv%C3%A3o-de-camargo/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-ink-700/60 hover:bg-ink-600 transition text-sm text-slate-200 border border-white/5"
          aria-label="Abrir LinkedIn"
        >
          <Linkedin className="w-4 h-4" />
          <span className="hidden sm:inline">LinkedIn</span>
        </a>
      </nav>
    </header>
  )
}
