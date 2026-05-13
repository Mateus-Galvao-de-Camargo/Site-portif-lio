export const projects = [
  {
    id: 'gerenciador-tarefas',
    title: 'Gerenciador de Tarefas',
    url: 'https://gerenciadordetarefasdomateus.vercel.app/',
    image: '/img/projeto-tarefas.png',
    accent: '#5b7bff',
    tags: ['React 18', 'Vite', 'Tailwind CSS', 'React Router', 'Lucide'],
    description:
      'Aplicação web de gerenciamento de tarefas construída em React 18 com Vite e Tailwind CSS. Permite criar tarefas com título e descrição, alternar a conclusão clicando no próprio título, abrir os detalhes e excluir permanentemente. Hospedado na Vercel como SPA estática, então é sem cold-start.',
    hasColdStart: false,
  },
  {
    id: 'study-root',
    title: 'Study Root — Sistema de Anotações',
    url: 'https://study-root-qxr4.onrender.com/',
    image: '/img/projeto-studyroot.png',
    accent: '#a855f7',
    tags: ['PHP 8.2', 'Apache', 'PostgreSQL (Neon)', 'TinyMCE', 'Docker', 'Render'],
    description:
      'Sistema gerenciador de anotações em PHP 8.2 + Apache rodando via Docker no Render, com banco PostgreSQL hospedado no Neon. Tem cadastro e login com bcrypt, CRUD completo de assuntos e anotações, editor rich text TinyMCE com autosave a cada 1,5s, busca client-side e segurança reforçada (prepared statements, proteção CSRF, sessões seguras e sanitização de HTML).',
    hasColdStart: true,
  },
  {
    id: 'cielo-sandbox',
    title: 'Integração Cielo Sandbox',
    url: 'https://integracaocomcielosandbox-bvf9gmcybzcng5ay.brazilsouth-01.azurewebsites.net/',
    image: '/img/projeto-cielo.png',
    accent: '#22c55e',
    tags: ['ASP.NET Core 8', 'Blazor Server', 'Entity Framework Core', 'Azure'],
    description:
      'Integração com o sandbox da API da Cielo para simulação de transações com cartões de teste. Construído em ASP.NET Core 8.0 com Blazor Server-side, Entity Framework Core (banco InMemory) e hospedado no Azure App Service. Demonstra o fluxo completo de autorização de pagamento sem cobrança real, ideal para validar a integração end-to-end com a Cielo E-Commerce.',
    hasColdStart: true,
  },
]

export const SLIDE_DURATION_MS = 45_000
