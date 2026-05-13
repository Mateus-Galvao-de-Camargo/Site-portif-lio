# Portfólio · Mateus Galvão de Camargo

Site de portfólio, construído como SPA estática para deploy gratuito no Vercel (sem cold-start). Mostra três projetos em carrossel com auto-rotate de 45 segundos.

## Stack

- **Vite 5** + **React 18** — SPA leve, build otimizado.
- **Tailwind CSS** — utilitários, bundle purgado em produção.
- **Framer Motion** — transições suaves entre slides.
- **Lucide React** — ícones SVG enxutos.

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

## Personalização rápida

- **Duração do slide**: edite `SLIDE_DURATION_MS` em `src/data/projects.js` (padrão 45000ms).
- **Textos e tags**: edite o array `projects` em `src/data/projects.js`.
- **Cores de destaque por projeto**: campo `accent` em cada projeto.
- **Aviso de cold-start**: `src/components/ColdStartBanner.jsx`.

## Acessibilidade & UX

- Navegação por teclado (← → para slides, espaço para pausar).
- Pause/play manual e indicador de tempo restante.
- Foco visível em todos os elementos interativos.
