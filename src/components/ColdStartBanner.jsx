import { Info } from 'lucide-react'

/**
 * Aviso fixo sobre cold-start dos servidores gratuitos.
 * Explicação em linguagem leiga, sem jargão técnico.
 */
export default function ColdStartBanner() {
  return (
    <div className="sticky top-0 z-40 w-full bg-amber-500/10 backdrop-blur-md border-b border-amber-400/20">
      <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-start gap-3 text-amber-100">
        <Info className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-300" aria-hidden="true" />
        <p className="text-xs md:text-sm leading-relaxed">
          <strong className="font-semibold">Aviso:</strong>{' '}
          dois dos projetos abaixo (Study Root e Cielo Sandbox) estão em servidores gratuitos que
          “hibernam” quando ficam um tempo sem ninguém usando. Por isso, ao clicar pela primeira
          vez, eles podem demorar entre <strong className="font-semibold">30 e 60 segundos</strong>{' '}
          para abrir mas é só o servidor “acordando”. Depois disso a navegação fica normal.
        </p>
      </div>
    </div>
  )
}
