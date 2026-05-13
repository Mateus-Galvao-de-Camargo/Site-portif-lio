import { useState } from 'react'
import Header from './components/Header.jsx'
import Carousel from './components/Carousel.jsx'
import ProjectInfo from './components/ProjectInfo.jsx'
import ColdStartBanner from './components/ColdStartBanner.jsx'
import Footer from './components/Footer.jsx'
import { projects } from './data/projects.js'

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeProject = projects[activeIndex]

  return (
    <div className="min-h-full flex flex-col">
      <ColdStartBanner />

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 md:px-10 animate-fade-in">
        <Header />

        <section className="mt-4 md:mt-6">
          <p className="text-sm uppercase tracking-[0.18em] text-accent-400/80 font-mono">
            Projetos em destaque
          </p>
          <h2 className="mt-2 text-3xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-br from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Três aplicações, três stacks, um dev.
          </h2>
          <p className="mt-3 text-slate-400 max-w-2xl">
            Cada projeto abaixo foi construído com uma stack diferente {'<'}React, PHP e .NET{'>'} <br />
            Mostrando vontade de aprender e capacidade de trabalhar em ecossistemas distintos <br />
            Clique em qualquer imagem do carrossel para abrir o projeto
          </p>
        </section>

        <section className="mt-8 md:mt-10">
          <Carousel
            projects={projects}
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
          />
          <ProjectInfo project={activeProject} />
        </section>
      </main>

      <Footer />
    </div>
  )
}
