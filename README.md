# Portfólio · Mateus Galvão de Camargo

Site de portfólio 100% client-side, construído como SPA estática para deploy gratuito no Vercel (sem cold-start). Mostra três projetos em carrossel com auto-rotate de 45 segundos.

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

## Build para produção

```bash
npm run build
npm run preview   # opcional, testa o build local
```

A saída fica em `dist/`.

## Deploy no Vercel

1. Suba este repositório no GitHub.
2. Acesse [vercel.com](https://vercel.com), faça login com GitHub e clique em **Add New… → Project**.
3. Importe o repositório. O Vercel detecta o Vite automaticamente:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Clique em **Deploy**. Em ~1 minuto o site está no ar em `https://<nome-do-projeto>.vercel.app`.

O arquivo `vercel.json` já está configurado para SPA routing e cache agressivo de assets.

## Estrutura

```
public/
  favicon.svg
  img/
    LEIA-ME.txt              ← instruções para você colocar os 3 PNGs aqui
src/
  main.jsx                   ← entry point
  App.jsx                    ← layout principal
  index.css                  ← Tailwind + estilos globais
  data/
    projects.js              ← títulos, descrições, URLs, tags dos 3 projetos
  components/
    Header.jsx
    ColdStartBanner.jsx      ← aviso fixo de cold-start
    Carousel.jsx             ← carrossel auto-rotate 45s
    ProjectInfo.jsx          ← título + descrição sincronizados
    Footer.jsx
index.html
vite.config.js
tailwind.config.js
postcss.config.js
vercel.json
```

## Imagens

Coloque os arquivos em `public/img/` com os nomes exatos:

- `projeto-tarefas.png`   — screenshot do Gerenciador de Tarefas (proporção 2:1, ex.: 1920×960)
- `projeto-studyroot.png` — screenshot do Study Root
- `projeto-cielo.png`     — screenshot da Cielo Sandbox
- `avatar.jpg`            — sua foto pessoal, quadrada (ex.: 400×400), rosto centralizado

O carrossel está configurado para proporção 2:1 (object-cover, object-top), encaixando perfeitamente as screenshots. Enquanto os arquivos não estiverem lá, o site mostra placeholders e não quebra.

Detalhes completos em `public/img/LEIA-ME.txt`.

## Personalização rápida

- **Duração do slide**: edite `SLIDE_DURATION_MS` em `src/data/projects.js` (padrão 45000ms).
- **Textos e tags**: edite o array `projects` em `src/data/projects.js`.
- **Cores de destaque por projeto**: campo `accent` em cada projeto.
- **Aviso de cold-start**: `src/components/ColdStartBanner.jsx`.

## Acessibilidade & UX

- Navegação por teclado (← → para slides, espaço para pausar).
- Pause/play manual e indicador de tempo restante.
- Foco visível em todos os elementos interativos.
- Imagens com `alt`, regiões com `role`/`aria-label` apropriados.
